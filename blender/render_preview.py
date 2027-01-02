"""Render multi-angle inspection stills, run-cycle contact sheet, and looping MP4 video.

Usage:
  /Applications/Blender.app/Contents/MacOS/Blender --background steampunk_mech.blend \
      --python render_preview.py -- --mode stills
  /Applications/Blender.app/Contents/MacOS/Blender --background steampunk_mech.blend \
      --python render_preview.py -- --mode video
"""

import argparse
import os
import subprocess
import sys
import bpy
import numpy as np
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
RENDERS_DIR = os.path.join(SCRIPT_DIR, "renders")


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["stills", "video", "all"], default="stills")
    parser.add_argument("--samples", type=int, default=40)
    return parser.parse_args(argv)


def aim_camera(cam, pos, target, lens=50.0):
    cam.location = Vector(pos)
    cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()


def set_rest_pose_temporarily(arm_obj, enable_rest):
    arm_obj.data.pose_position = "REST" if enable_rest else "POSE"
    bpy.context.view_layer.update()


def render_stills(samples=40):
    os.makedirs(RENDERS_DIR, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.image_settings.file_format = "PNG"
    cam = scene.camera
    arm_obj = bpy.data.objects["SteampunkMech_Rig"]

    # 1. Hero 3/4 Rest Pose (matches reference image angle closely for visual comparison!)
    set_rest_pose_temporarily(arm_obj, True)
    scene.frame_set(1)
    scene.render.resolution_x = 768
    scene.render.resolution_y = 1024
    aim_camera(cam, (-1.95, -5.15, 2.95), (0.04, 0.05, 1.66), lens=50.0)
    hero_path = os.path.join(RENDERS_DIR, "hero_34_rest.png")
    scene.render.filepath = hero_path
    bpy.ops.render.render(write_still=True)
    print("[RENDER] Saved", hero_path)

    # 2. Multi-angle turnaround (Front, Side-Right, Side-Left, Back) stitched into 2x2 sheet
    scene.render.resolution_x = 512
    scene.render.resolution_y = 640
    views = [
        ("front", (0.0, -5.8, 1.75), (0.0, 0.0, 1.65), 50.0),
        ("side_right", (-5.8, 0.0, 1.75), (0.0, 0.0, 1.65), 50.0),
        ("side_left", (5.8, 0.0, 1.75), (0.0, 0.0, 1.65), 50.0),
        ("back", (0.8, 5.8, 2.15), (0.0, 0.0, 1.68), 50.0),
    ]
    view_paths = []
    for vname, pos, tgt, lens in views:
        aim_camera(cam, pos, tgt, lens=lens)
        vp = os.path.join(RENDERS_DIR, f"_view_{vname}.png")
        scene.render.filepath = vp
        bpy.ops.render.render(write_still=True)
        view_paths.append(vp)

    # Stitch 2x2 turnaround image using Blender's image API + numpy
    _stitch_grid(view_paths, cols=2, rows=2, out_path=os.path.join(RENDERS_DIR, "turnaround_rest.png"))

    # 3. 8-Frame Run-Cycle Contact Sheet (Side-3/4 action angle!)
    set_rest_pose_temporarily(arm_obj, False)
    if "Run" in bpy.data.actions:
        arm_obj.animation_data.action = bpy.data.actions["Run"]
        if hasattr(bpy.data.actions["Run"], "slots") and len(bpy.data.actions["Run"].slots) > 0:
            arm_obj.animation_data.action_slot = bpy.data.actions["Run"].slots[0]
    scene.render.resolution_x = 448
    scene.render.resolution_y = 448
    scene.cycles.samples = max(24, samples // 2)
    aim_camera(cam, (-4.15, -3.55, 1.95), (0.0, 0.0, 1.55), lens=46.0)
    run_frames = [1, 4, 7, 10, 13, 16, 19, 22]
    run_paths = []
    for f in run_frames:
        scene.frame_set(f)
        fp = os.path.join(RENDERS_DIR, f"_run_f{f:02d}.png")
        scene.render.filepath = fp
        bpy.ops.render.render(write_still=True)
        run_paths.append(fp)

    _stitch_grid(run_paths, cols=4, rows=2, out_path=os.path.join(RENDERS_DIR, "run_contact_sheet.png"))

    # Clean up temp tiles
    for p in view_paths + run_paths:
        if os.path.exists(p):
            os.remove(p)

    # 4. 5-Action Contact Sheet for Steampunk Mech (Idle, Walk, Run, Jump, Attack — 3 key poses each!)
    set_rest_pose_temporarily(arm_obj, False)
    scene.render.resolution_x = 384
    scene.render.resolution_y = 384
    scene.cycles.samples = max(20, samples // 2)
    aim_camera(cam, (-3.65, -4.35, 2.25), (0.0, 0.0, 1.65), lens=44.0)
    mech_actions = [
        ("Idle", [1, 13, 25]),
        ("Walk", [1, 11, 22]),
        ("Run", [1, 7, 15]),
        ("Jump", [9, 21, 33]),      # Crouch, Airborne Leap, Landing Squash!
        ("Attack", [12, 25, 30]),   # Right Brass Haymaker, Overhead Windup, Double Ground Slam!
    ]
    ma_paths = []
    for aname, frames in mech_actions:
        if aname not in bpy.data.actions:
            continue
        act = bpy.data.actions[aname]
        arm_obj.animation_data.action = act
        if hasattr(act, "slots") and len(act.slots) > 0:
            arm_obj.animation_data.action_slot = act.slots[0]
        for f in frames:
            scene.frame_set(f)
            mp = os.path.join(RENDERS_DIR, f"_mech_{aname}_f{f:02d}.png")
            scene.render.filepath = mp
            bpy.ops.render.render(write_still=True)
            ma_paths.append(mp)
    if len(ma_paths) == 15:
        _stitch_grid(ma_paths, cols=3, rows=5, out_path=os.path.join(RENDERS_DIR, "mech_actions_sheet.png"))
    for p in ma_paths:
        if os.path.exists(p):
            os.remove(p)

    # Also render one crisp hero-action still at peak mid-stride (Run frame 7)
    if "Run" in bpy.data.actions:
        arm_obj.animation_data.action = bpy.data.actions["Run"]
        if hasattr(bpy.data.actions["Run"], "slots") and len(bpy.data.actions["Run"].slots) > 0:
            arm_obj.animation_data.action_slot = bpy.data.actions["Run"].slots[0]
    scene.frame_set(7)
    scene.render.resolution_x = 768
    scene.render.resolution_y = 1024
    scene.cycles.samples = samples
    aim_camera(cam, (-2.65, -4.75, 2.35), (0.0, 0.0, 1.62), lens=48.0)
    action_path = os.path.join(RENDERS_DIR, "hero_running_action.png")
    scene.render.filepath = action_path
    bpy.ops.render.render(write_still=True)
    print("[RENDER] Saved", action_path)


def _stitch_grid(img_paths, cols, rows, out_path):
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
        # Blender images are bottom-up: row 0 goes at the TOP of the canvas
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


def render_run_video(samples=32):
    os.makedirs(RENDERS_DIR, exist_ok=True)
    frames_dir = os.path.join(RENDERS_DIR, "_frames")
    os.makedirs(frames_dir, exist_ok=True)

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 768
    scene.render.resolution_y = 768
    scene.render.image_settings.file_format = "PNG"

    arm_obj = bpy.data.objects["SteampunkMech_Rig"]
    set_rest_pose_temporarily(arm_obj, False)
    if "Run" in bpy.data.actions:
        arm_obj.animation_data.action = bpy.data.actions["Run"]
        if hasattr(bpy.data.actions["Run"], "slots") and len(bpy.data.actions["Run"].slots) > 0:
            arm_obj.animation_data.action_slot = bpy.data.actions["Run"].slots[0]

    cam = scene.camera
    # Dynamic 3/4 side-front angle that showcases the chest gear, gauge, spinning fans,
    # billowing steam, and powerful running stride all at once!
    aim_camera(cam, (-3.65, -4.15, 2.10), (0.0, 0.05, 1.58), lens=48.0)

    for f in range(1, 25):
        scene.frame_set(f)
        scene.render.filepath = os.path.join(frames_dir, f"frame_{f:04d}.png")
        bpy.ops.render.render(write_still=True)

    mp4_path = os.path.join(RENDERS_DIR, "run_cycle.mp4")
    # Loop the 24-frame seamless cycle 4 times (4 seconds @ 24fps) into H.264 MP4
    cmd = [
        "ffmpeg", "-y",
        "-stream_loop", "3",
        "-framerate", "24",
        "-i", os.path.join(frames_dir, "frame_%04d.png"),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "18",
        "-movflags", "+faststart",
        mp4_path,
    ]
    subprocess.run(cmd, check=True)
    print("[RENDER] Encoded", mp4_path)

    # Also generate a compact looping GIF for easy quick preview
    gif_path = os.path.join(RENDERS_DIR, "run_cycle.gif")
    cmd_gif = [
        "ffmpeg", "-y",
        "-framerate", "24",
        "-i", os.path.join(frames_dir, "frame_%04d.png"),
        "-vf", "fps=24,scale=512:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse",
        gif_path,
    ]
    subprocess.run(cmd_gif, check=True)
    print("[RENDER] Encoded", gif_path)

    # Clean up individual frame PNGs
    for fn in os.listdir(frames_dir):
        os.remove(os.path.join(frames_dir, fn))
    os.rmdir(frames_dir)


def main():
    args = parse_args()
    if args.mode in ("stills", "all"):
        render_stills(samples=args.samples)
    if args.mode in ("video", "all"):
        render_run_video(samples=max(24, args.samples - 8))


if __name__ == "__main__":
    main()
