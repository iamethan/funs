"""Render inspection stills & 5-action contact sheet for the Dwarf Warrior."""

import os
import sys
import bpy
import numpy as np
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
RENDERS_DIR = os.path.join(SCRIPT_DIR, "renders")


def aim_cam(cam, pos, tgt, lens=50.0):
    cam.location = Vector(pos)
    cam.data.lens = lens
    cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()


def stitch_grid(img_paths, cols, rows, out_path):
    imgs = []
    w, h = 0, 0
    for p in img_paths:
        im = bpy.data.images.load(p)
        w, h = im.size[0], im.size[1]
        arr = np.array(im.pixels[:], dtype=np.float32).reshape((h, w, 4))
        imgs.append(arr)
        bpy.data.images.remove(im)

    canvas = np.zeros((rows * h, cols * w, 4), dtype=np.float32)
    for idx, arr in enumerate(imgs):
        r = idx // cols
        c = idx % cols
        y0 = (rows - 1 - r) * h
        x0 = c * w
        canvas[y0 : y0 + h, x0 : x0 + w, :] = arr

    out_im = bpy.data.images.new("GridOut", width=cols * w, height=rows * h, alpha=True)
    out_im.pixels.foreach_set(canvas.ravel())
    out_im.filepath_raw = out_path
    out_im.file_format = "PNG"
    out_im.save()
    bpy.data.images.remove(out_im)
    print("[RENDER] Stitched", out_path)


def activate_action(arm_obj, action_name):
    act = bpy.data.actions[action_name]
    arm_obj.animation_data.action = act
    # Ensure Blender 5.3 action_slot matches the armature slot
    if hasattr(act, "slots") and len(act.slots) > 0:
        arm_obj.animation_data.action_slot = act.slots[0]


def main():
    os.makedirs(RENDERS_DIR, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.use_denoising = True
    scene.render.image_settings.file_format = "PNG"

    cam = scene.camera
    arm_obj = bpy.data.objects["DwarfWarrior_Rig"]

    # 1. Hero 3/4 Idle Pose (matches reference image composition!)
    activate_action(arm_obj, "Idle")
    scene.frame_set(1)
    scene.cycles.samples = 40
    scene.render.resolution_x = 768
    scene.render.resolution_y = 768
    aim_cam(cam, (-1.15, -3.75, 1.55), (0.04, 0.0, 1.12), lens=50.0)
    hero_path = os.path.join(RENDERS_DIR, "dwarf_warrior.png")
    scene.render.filepath = hero_path
    bpy.ops.render.render(write_still=True)
    print("[RENDER] Saved", hero_path)

    # 2. 4-Angle Turnaround in Idle Battle Pose (Front, Right, Left, Back)
    scene.cycles.samples = 28
    scene.render.resolution_x = 480
    scene.render.resolution_y = 480
    views = [
        ("front", (0.0, -3.9, 1.25), (0.0, 0.0, 1.08), 50.0),
        ("right", (-3.9, 0.0, 1.25), (0.0, 0.0, 1.08), 50.0),
        ("left", (3.9, 0.0, 1.25), (0.0, 0.0, 1.08), 50.0),
        ("back", (0.5, 3.9, 1.45), (0.0, 0.0, 1.12), 50.0),
    ]
    v_paths = []
    for vn, pos, tgt, lens in views:
        aim_cam(cam, pos, tgt, lens)
        vp = os.path.join(RENDERS_DIR, f"_dw_{vn}.png")
        scene.render.filepath = vp
        bpy.ops.render.render(write_still=True)
        v_paths.append(vp)
    stitch_grid(v_paths, 2, 2, os.path.join(RENDERS_DIR, "dwarf_turnaround.png"))

    # 3. 5-Action Contact Sheet (Row 0..4: Idle, Walk, Run, Jump, Attack — 3 key poses each = 5x3 grid!)
    scene.cycles.samples = 20
    scene.render.resolution_x = 384
    scene.render.resolution_y = 384
    aim_cam(cam, (-2.65, -3.35, 1.65), (0.0, 0.0, 1.12), lens=46.0)
    action_samples = [
        ("Idle", [1, 13, 25]),
        ("Walk", [1, 9, 18]),
        ("Run", [1, 6, 13]),
        ("Jump", [8, 20, 30]),      # Crouch, Apex Leap, Landing Squash!
        ("Attack", [9, 22, 28]),    # Shield Bash, Overhead Windup, Crushing Smash!
    ]
    a_paths = []
    for aname, frames in action_samples:
        activate_action(arm_obj, aname)
        for f in frames:
            scene.frame_set(f)
            ap = os.path.join(RENDERS_DIR, f"_dw_{aname}_f{f:02d}.png")
            scene.render.filepath = ap
            bpy.ops.render.render(write_still=True)
            a_paths.append(ap)
    stitch_grid(a_paths, 3, 5, os.path.join(RENDERS_DIR, "dwarf_actions_sheet.png"))

    for p in v_paths + a_paths:
        if os.path.exists(p):
            os.remove(p)


if __name__ == "__main__":
    main()
