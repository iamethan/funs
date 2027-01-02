#!/usr/bin/env python3
"""Scan the blender/ directory for all .glb / .gltf models and rendered previews,
generating models_manifest.js (+ models_inline.js for zero-server file:// viewing).

Usage:
  python3 blender/scan_models.py
"""

import base64
import json
import os
import struct
import time

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

FRIENDLY_NAMES = {
    "steampunk_mech": "蒸汽朋克重装锅炉机甲",
    "dwarf_warrior": "烈焰矮人锤盾战士",
}

FRIENDLY_DESCS = {
    "steampunk_mech": "双烟囱黄铜锅炉重装机甲，含胸甲 16 齿大齿轮、右肩蒸汽压力表、旋转散热风扇，内置 5 套原地动作（待机 / 行走 / 奔跑 / 跳跃 / 战斗连招）。",
    "dwarf_warrior": "烈焰冲天辫矮人锤盾战士，钢甲战锤与木芯钢边护盾，内置 5 套原地动作（待机 / 行走 / 奔跑 / 跳跃 / 战斗连招）。",
}


def inspect_glb(filepath):
    """Extract lightweight metadata (mesh/vert/tri/material/animation summary) from a GLB."""
    size_bytes = os.path.getsize(filepath)
    info = {
        "sizeBytes": size_bytes,
        "meshes": 0,
        "vertices": 0,
        "triangles": 0,
        "materials": 0,
        "nodes": 0,
        "animations": [],
    }
    try:
        with open(filepath, "rb") as f:
            header = f.read(12)
            if len(header) < 12:
                return info
            magic, _ver, _length = struct.unpack("<III", header)
            if magic != 0x46546C67:  # 'glTF'
                return info
            clen, ctype = struct.unpack("<II", f.read(8))
            if ctype != 0x4E4F534A:  # 'JSON'
                return info
            gltf = json.loads(f.read(clen).decode("utf-8"))
    except Exception:
        return info

    accessors = gltf.get("accessors", [])
    meshes = gltf.get("meshes", [])
    info["meshes"] = len(meshes)
    info["materials"] = len(gltf.get("materials", []))
    info["nodes"] = len(gltf.get("nodes", []))

    verts = 0
    tris = 0
    for mesh in meshes:
        for prim in mesh.get("primitives", []):
            pos_idx = prim.get("attributes", {}).get("POSITION")
            if pos_idx is not None and pos_idx < len(accessors):
                verts += accessors[pos_idx].get("count", 0)
            ind_idx = prim.get("indices")
            mode = prim.get("mode", 4)  # 4 = TRIANGLES
            if mode == 4:
                if ind_idx is not None and ind_idx < len(accessors):
                    tris += accessors[ind_idx].get("count", 0) // 3
                elif pos_idx is not None and pos_idx < len(accessors):
                    tris += accessors[pos_idx].get("count", 0) // 3
    info["vertices"] = verts
    info["triangles"] = tris

    for anim in gltf.get("animations", []):
        name = anim.get("name") or "Animation"
        max_t = 0.0
        for s in anim.get("samplers", []):
            in_idx = s.get("input")
            if in_idx is not None and in_idx < len(accessors):
                mx = accessors[in_idx].get("max")
                if mx and len(mx) > 0:
                    max_t = max(max_t, float(mx[0]))
        info["animations"].append({
            "name": name,
            "duration": round(max_t, 3),
            "channels": len(anim.get("channels", [])),
        })
    return info


def scan_and_write(base_dir=SCRIPT_DIR, max_inline_mb=12.0):
    """Discover all .glb / .gltf models and rendered previews in base_dir."""
    models = []
    inline_map = {}

    # Walk base_dir (root and immediate subdirectories, skipping hidden/vendor/src)
    skip_dirs = {"src", "tools", "vendor", "__pycache__", ".git", "node_modules"}
    candidates = []
    for root, dirs, files in os.walk(base_dir):
        dirs[:] = sorted(d for d in dirs if not d.startswith(".") and d not in skip_dirs)
        for fn in sorted(files):
            lower = fn.lower()
            if lower.endswith(".glb") or lower.endswith(".gltf"):
                rel = os.path.relpath(os.path.join(root, fn), base_dir).replace("\\", "/")
                candidates.append((rel, os.path.join(root, fn)))

    # Scan renders/ for preview gallery images/GIFs
    renders = []
    renders_dir = os.path.join(base_dir, "renders")
    if os.path.isdir(renders_dir):
        label_map = {
            "hero_34_rest.png": "机甲 · 3/4 静态主视觉",
            "hero_running_action.png": "机甲 · 跑动冲刺定格",
            "mech_actions_sheet.png": "机甲 · 五动作分解图",
            "turnaround_rest.png": "机甲 · 四视角三视图",
            "run_contact_sheet.png": "机甲 · 8 帧跑动分解",
            "run_cycle.gif": "机甲 · 循环跑动 GIF",
            "dwarf_warrior.png": "矮人战士 · 3/4 主视觉",
            "dwarf_turnaround.png": "矮人战士 · 四视角三视图",
            "dwarf_actions_sheet.png": "矮人战士 · 五动作分解图",
        }
        order = [
            "dwarf_warrior.png",
            "dwarf_actions_sheet.png",
            "dwarf_turnaround.png",
            "hero_34_rest.png",
            "mech_actions_sheet.png",
            "hero_running_action.png",
            "run_cycle.gif",
            "turnaround_rest.png",
            "run_contact_sheet.png",
        ]
        found = [
            fn for fn in os.listdir(renders_dir)
            if not fn.startswith(".") and fn.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".gif"))
        ]
        found.sort(key=lambda x: (order.index(x) if x in order else 999, x))
        for fn in found:
            rel = f"renders/{fn}"
            renders.append({
                "file": rel,
                "name": label_map.get(fn, fn),
                "sizeBytes": os.path.getsize(os.path.join(renders_dir, fn)),
            })

    default_thumb = "renders/hero_34_rest.png" if os.path.exists(os.path.join(base_dir, "renders/hero_34_rest.png")) else None

    for rel, full_path in candidates:
        stem = os.path.splitext(os.path.basename(rel))[0]
        meta = inspect_glb(full_path) if rel.lower().endswith(".glb") else {
            "sizeBytes": os.path.getsize(full_path),
            "meshes": 0,
            "vertices": 0,
            "triangles": 0,
            "materials": 0,
            "nodes": 0,
            "animations": [],
        }

        # Check matching .blend companion file
        blend_rel = os.path.splitext(rel)[0] + ".blend"
        has_blend = os.path.exists(os.path.join(base_dir, blend_rel))

        # Check per-model thumbnail or default
        thumb = None
        for cand_thumb in (f"renders/{stem}.png", f"{stem}.png"):
            if os.path.exists(os.path.join(base_dir, cand_thumb)):
                thumb = cand_thumb
                break
        if thumb is None and stem == "steampunk_mech":
            thumb = default_thumb

        # Embed base64 fallback for file:// double-click opening (only for .glb under limit)
        has_inline = False
        if rel.lower().endswith(".glb") and meta["sizeBytes"] <= max_inline_mb * 1024 * 1024:
            with open(full_path, "rb") as f:
                inline_map[rel] = base64.b64encode(f.read()).decode("ascii")
            has_inline = True

        models.append({
            "id": stem,
            "name": FRIENDLY_NAMES.get(stem, stem.replace("_", " ").replace("-", " ").title()),
            "description": FRIENDLY_DESCS.get(stem, f"位于当前目录的 3D 模型文件：{rel}"),
            "file": rel,
            "blendFile": blend_rel if has_blend else None,
            "thumbnail": thumb,
            "hasInline": has_inline,
            "updatedAt": int(os.path.getmtime(full_path)),
            **meta,
        })

    manifest = {
        "generatedAt": int(time.time()),
        "directory": os.path.basename(base_dir),
        "models": models,
        "renders": renders,
    }

    manifest_path = os.path.join(base_dir, "models_manifest.js")
    with open(manifest_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by scan_models.py — do not hand-edit.\n")
        f.write("window.BLENDER_CATALOG = ")
        json.dump(manifest, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    inline_path = os.path.join(base_dir, "models_inline.js")
    with open(inline_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated base64 GLB fallback for zero-server file:// viewing.\n")
        f.write("window.BLENDER_INLINE_GLB = ")
        json.dump(inline_map, f, ensure_ascii=True)
        f.write(";\n")

    print(f"[SCAN] Indexed {len(models)} model(s) and {len(renders)} render(s) -> models_manifest.js")
    return manifest


if __name__ == "__main__":
    scan_and_write()
