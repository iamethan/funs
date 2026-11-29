#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_heightmap.py — 生成海平面下降演示用的全球高程 / 水深图。

数据源：AWS Open Data 上的 Mapzen Terrain Tiles（Terrarium PNG）。
  zoom 3 时陆地和海洋全部来自 ETOPO1（1 角分全球地形 + 测深）。
  瓦片编码：elevation(m) = R*256 + G + B/256 - 32768

输出：
  assets/height_<W>x<H>.png   12 位编码，拆成 R（高 8 位）+ G（低 4 位，左对齐 ×16），B = 0
                              code = R*255*16 + G*255/16，e = code*step - OFFSET（米）
                              高程是两通道的线性组合，GPU 双线性滤波 / mipmap 都安全
  src/hypsometry.json         每 50 m 一档的地表面积累计占比（按 cos 纬度加权）
  src/landmarks.json          地标点及其在网格上采样到的高程
  tools/.cache/preview_*.png  仅供人工检查的彩色预览图

用法：python3 tools/build_heightmap.py [--zoom 3] [--width 2048] [--step 8]
"""
import argparse
import json
import math
import os
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", ".cache")
TILE_URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"
OFFSET = 12000  # 存储偏移：e + OFFSET >= 0
BIN = 50        # 面积-高程表步长（米）

# 地标：lat/lon 为 WGS84 度；elev 由脚本采样后写入
LANDMARKS = [
    {"id": "everest", "name": "珠穆朗玛峰", "lat": 27.988, "lon": 86.925, "kind": "land", "note": "8848 m"},
    {"id": "challenger", "name": "挑战者深渊", "lat": 11.373, "lon": 142.591, "kind": "trench", "note": "约 −10900 m"},
    {"id": "puerto", "name": "波多黎各海沟", "lat": 19.72, "lon": -66.5, "kind": "trench", "note": "约 −8400 m"},
    {"id": "midridge", "name": "中大西洋海岭", "lat": 45.0, "lon": -28.0, "kind": "ridge", "note": "洋中脊"},
    {"id": "east_china_shelf", "name": "东海大陆架", "lat": 29.0, "lon": 124.5, "kind": "shelf", "note": "大陆架"},
    {"id": "beringia", "name": "白令陆桥", "lat": 62.5, "lon": -173.5, "kind": "shelf", "note": "冰期时的陆地通道"},
    {"id": "dogger", "name": "多格滩（北海陆桥）", "lat": 54.5, "lon": 2.5, "kind": "shelf", "note": "冰期时的陆地"},
]


def fetch_tile(z, x, y):
    path = os.path.join(CACHE, "terrarium", str(z), str(x), "%d.png" % y)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    url = TILE_URL.format(z=z, x=x, y=y)
    last = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "sea-level-demo/1.0"})
            with urllib.request.urlopen(req, timeout=30) as r, open(path, "wb") as f:
                f.write(r.read())
            return path
        except Exception as exc:  # 网络抖动就重试
            last = exc
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError("download failed: %s (%s)" % (url, last))


def load_mosaic(zoom):
    n = 1 << zoom
    size = 256 * n
    coords = [(x, y) for y in range(n) for x in range(n)]
    with ThreadPoolExecutor(max_workers=8) as pool:
        paths = list(pool.map(lambda c: fetch_tile(zoom, c[0], c[1]), coords))
    elev = np.zeros((size, size), dtype=np.float32)
    for (x, y), path in zip(coords, paths):
        arr = np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)
        elev[y * 256:(y + 1) * 256, x * 256:(x + 1) * 256] = (
            arr[..., 0] * 256.0 + arr[..., 1] + arr[..., 2] / 256.0 - 32768.0
        )
    return elev


def resample_equirect(mosaic, width):
    """墨卡托拼接图 → 等距圆柱投影（双线性）。极点以外夹取到边缘行。"""
    size = mosaic.shape[0]
    height = width // 2
    lon = -180.0 + (np.arange(width) + 0.5) * 360.0 / width
    lat = 90.0 - (np.arange(height) + 0.5) * 180.0 / height
    fx = (lon + 180.0) / 360.0 * size - 0.5
    fy = (1.0 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2.0 * size - 0.5

    x0 = np.clip(np.floor(fx).astype(np.int64), 0, size - 1)
    x1 = np.clip(x0 + 1, 0, size - 1)
    tx = np.clip(fx - np.floor(fx), 0.0, 1.0)
    y0 = np.clip(np.floor(fy).astype(np.int64), 0, size - 1)
    y1 = np.clip(y0 + 1, 0, size - 1)
    ty = np.clip(fy - np.floor(fy), 0.0, 1.0)

    top = mosaic[y0][:, x0] * (1.0 - tx) + mosaic[y0][:, x1] * tx
    bot = mosaic[y1][:, x0] * (1.0 - tx) + mosaic[y1][:, x1] * tx
    e = top * (1.0 - ty)[:, None] + bot * ty[:, None]

    # 墨卡托只覆盖 ±85.05°，以外的极区用边缘环的平均高程平缓填充，避免径向条纹
    cap = math.degrees(math.atan(math.sinh(math.pi)))  # 墨卡托纬度上限 ≈ 85.05°
    north = np.clip((lat - cap) / (90.0 - cap), 0.0, 1.0)[:, None]
    south = np.clip((-lat - cap) / (90.0 - cap), 0.0, 1.0)[:, None]
    e = e * (1.0 - north) + mosaic[0].mean() * north
    e = e * (1.0 - south) + mosaic[-1].mean() * south
    return e, lat, lon


def build_hypsometry(e, lat):
    lo, hi = -11500, 9000
    edges = np.arange(lo, hi + BIN, BIN, dtype=np.float64)
    weights = np.broadcast_to(np.cos(np.radians(lat))[:, None], e.shape)
    hist, _ = np.histogram(e, bins=edges, weights=weights)
    below = np.concatenate(([0.0], np.cumsum(hist))) / weights.sum()
    return {
        "bin": BIN,
        "edges": edges.tolist(),
        "below": [float(v) for v in below],  # below[k] = 高程低于 edges[k] 的地表占比
        "minElevation": float(e.min()),
        "maxElevation": float(e.max()),
    }


def frac_below(hyp, level):
    edges = np.asarray(hyp["edges"])
    below = np.asarray(hyp["below"])
    return float(np.interp(level, edges, below))


def sample(e, lat, lon):
    height, width = e.shape
    j = int(np.clip(round((90.0 - lat) / 180.0 * height - 0.5), 0, height - 1))
    i = int(np.clip(round((lon + 180.0) / 360.0 * width - 0.5), 0, width - 1))
    return float(e[j, i])


def preview(e, path, width=1024):
    """彩色预览图，只用来人工检查大陆位置和数值范围。"""
    small = np.asarray(Image.fromarray(e).resize((width, width // 2), Image.BILINEAR), dtype=np.float32)
    out = np.zeros(small.shape + (3,), dtype=np.float32)
    sea = small < 0
    d = np.clip(-small / 6000.0, 0.0, 1.0)[..., None]
    land = np.clip(small / 5000.0, 0.0, 1.0)[..., None]
    out[:] = (1.0 - d) * np.array([0.75, 0.92, 1.0]) + d * np.array([0.02, 0.08, 0.35])
    land_col = (1.0 - land) * np.array([0.35, 0.65, 0.25]) + land * np.array([0.95, 0.9, 0.85])
    out[sea == False] = land_col[sea == False]
    os.makedirs(os.path.dirname(path), exist_ok=True)
    Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).save(path)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--zoom", type=int, default=3, help="瓦片层级（3 = 8x8 张，赤道处约等于 2048 宽）")
    ap.add_argument("--width", type=int, default=2048, help="输出宽度（高度为其一半）")
    ap.add_argument("--step", type=float, default=8.0, help="高程量化步长（米），需满足 (11000+9000)/step <= 4095")
    args = ap.parse_args()
    if (11000 + 9000) / args.step > 4095:
        sys.exit("step 太小：12 位编码放不下")

    t0 = time.time()
    print("下载 / 拼接 zoom %d 瓦片 ..." % args.zoom)
    mosaic = load_mosaic(args.zoom)
    e, lat, lon = resample_equirect(mosaic, args.width)
    del mosaic

    height = args.width // 2
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "src"), exist_ok=True)

    # 1) 12 位高程图：R = code 高 8 位，G = code 低 4 位（左对齐）
    code = np.clip(np.rint(e / args.step + OFFSET / args.step), 0, 4095).astype(np.uint32)
    rgb = np.stack((code >> 4, (code & 15) << 4, np.zeros_like(code)), axis=-1).astype(np.uint8)
    png_name = "height_%dx%d.png" % (args.width, height)
    png_path = os.path.join(ROOT, "assets", png_name)
    Image.fromarray(rgb).save(png_path, optimize=True)
    e = code.astype(np.float32) * args.step - OFFSET  # 后续统计基于量化后的值

    # 2) 面积-高程表
    hyp = build_hypsometry(e, lat)
    hyp["step"] = args.step
    hyp["offset"] = OFFSET
    with open(os.path.join(ROOT, "src", "hypsometry.json"), "w", encoding="utf-8") as f:
        json.dump(hyp, f, ensure_ascii=False)

    # 3) 地标高程
    marks = []
    for m in LANDMARKS:
        item = dict(m)
        item["elev"] = round(sample(e, m["lat"], m["lon"]), 1)
        marks.append(item)
    with open(os.path.join(ROOT, "src", "landmarks.json"), "w", encoding="utf-8") as f:
        json.dump(marks, f, ensure_ascii=False, indent=2)

    preview(e, os.path.join(CACHE, "preview_%s.png" % png_name.replace(".png", "")))

    # 4) 校验表
    print("\n高程范围: %.0f m ~ %.0f m" % (e.min(), e.max()))
    print("0 m 以下地表占比: %.2f%%   (ETOPO1 文献值约 70.8%%)" % (100 * frac_below(hyp, 0)))
    print("-3688 m 以下占比: %.2f%% (全球平均海洋深度)" % (100 * frac_below(hyp, -3688)))
    print("-200 m 以下占比: %.2f%%  -1000 m: %.2f%%  -4000 m: %.2f%%  -6000 m: %.2f%%" % tuple(
        100 * frac_below(hyp, lv) for lv in (-200, -1000, -4000, -6000)))
    print("\n地标采样:")
    for m in marks:
        print("  %-14s lat=%7.2f lon=%8.2f  elev=%8.1f m   %s" % (m["id"], m["lat"], m["lon"], m["elev"], m["note"]))
    print("\n输出: %s (%.1f MB), 用时 %.1fs" % (png_path, os.path.getsize(png_path) / 1e6, time.time() - t0))


if __name__ == "__main__":
    sys.exit(main())
