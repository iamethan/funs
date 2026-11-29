#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
embed_textures.py — 把贴图转成 base64 data URL，写进 textures.js。

为什么要内嵌：直接双击打开 index.html 时页面跑在 file:// 下，
浏览器会把本地图片视为跨域资源，拒绝上传为 WebGL 贴图；data URL 则没有这个问题。

用法：python3 tools/embed_textures.py
"""
import base64
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ITEMS = [
    ("height", "assets/height_2048x1024.png", "image/png"),
    ("day", "assets/earth_day_4096.jpg", "image/jpeg"),
]


def main():
    out = os.path.join(ROOT, "textures.js")
    with open(out, "w", encoding="utf-8") as f:
        f.write("// 自动生成，请勿手改：python3 tools/embed_textures.py\n")
        f.write("// 贴图以 data URL 内嵌，保证 file:// 下也能上传为 WebGL 贴图\n")
        f.write("window.EARTH_TEXTURES = {\n")
        for key, rel, mime in ITEMS:
            with open(os.path.join(ROOT, rel), "rb") as img:
                b64 = base64.b64encode(img.read()).decode("ascii")
            f.write('  %s: "data:%s;base64,%s",\n' % (key, mime, b64))
        f.write("};\n")
    print("textures.js: %.2f MB" % (os.path.getsize(out) / 1e6))


if __name__ == "__main__":
    main()
