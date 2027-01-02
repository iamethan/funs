"""Master build script: creates the 3D Steampunk Boiler Mech, rig, run animation,
studio lighting, saves steampunk_mech.blend, and exports steampunk_mech.glb.

Run via Blender CLI:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python build_mech.py
"""

import math
import os
import sys
import bpy
from mathutils import Vector, Euler

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from materials import create_mech_materials
from mech_parts import build_all_mech_parts
from rig_animate import create_armature_and_parent, create_all_mech_animations


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_world_and_lighting(studio_col, floor_mat):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 48
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = -0.10

    # Warm vintage studio paper/parchment sky backdrop (rich contrast for metallic brass & dark iron!)
    world = bpy.data.worlds.new("SteampunkStudioWorld")
    scene.world = world
    if world.node_tree is None:
        world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.72, 0.67, 0.56, 1.0)
    bg.inputs["Strength"].default_value = 0.34
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])

    # Ground tiled workshop floor plane at Z = 0.0
    bpy.ops.mesh.primitive_plane_add(size=24.0, location=(0.0, 0.0, 0.0))
    floor = bpy.context.active_object
    floor.name = "Studio_Floor"
    floor.data.materials.append(floor_mat)
    for col in list(floor.users_collection):
        col.objects.unlink(floor)
    studio_col.objects.link(floor)

    def add_area_light(name, loc, target, energy, size, color):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        lobj.location = Vector(loc)
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        studio_col.objects.link(lobj)
        return lobj

    # 1. Warm Key Light from upper-front-left -> crisp golden-copper specular highlights & deep modeling shadows!
    add_area_light(
        "Key_Light",
        loc=(-3.9, -4.5, 5.1),
        target=(0.0, 0.0, 1.65),
        energy=1350.0,
        size=2.0,
        color=(1.0, 0.88, 0.72),
    )
    # 2. Subtle Cool Fill Light from front-right (preserves rich shadow contrast!)
    add_area_light(
        "Fill_Light",
        loc=(4.6, -3.5, 2.7),
        target=(0.0, 0.0, 1.5),
        energy=260.0,
        size=3.6,
        color=(0.76, 0.86, 1.0),
    )
    # 3. Crisp Rim / Back Light to carve out brass pauldrons & smokestacks
    add_area_light(
        "Rim_Light",
        loc=(2.3, 4.7, 4.4),
        target=(0.0, 0.0, 1.9),
        energy=1050.0,
        size=1.8,
        color=(1.0, 0.84, 0.66),
    )
    # 4. Overhead specular accent light
    add_area_light(
        "Top_Spec_Light",
        loc=(-0.8, -1.6, 6.2),
        target=(0.0, -0.1, 1.8),
        energy=360.0,
        size=1.8,
        color=(1.0, 0.95, 0.86),
    )

    # Hero 3/4 Camera (matching the dynamic high-3/4 angle of the reference artwork!)
    cam_data = bpy.data.cameras.new("HeroCamera")
    cam_data.lens = 52.0
    cam_obj = bpy.data.objects.new("HeroCamera", cam_data)
    cam_pos = Vector((-2.15, -5.25, 3.05))
    cam_target = Vector((0.02, 0.05, 1.62))
    cam_obj.location = cam_pos
    cam_obj.rotation_euler = (cam_target - cam_pos).to_track_quat("-Z", "Y").to_euler()
    studio_col.objects.link(cam_obj)
    scene.camera = cam_obj


def export_clean_glb(mech_col, arm_obj, mats, out_path):
    """Export ONLY the Mech collection (meshes + rig + all 5 NLA animations) as a clean GLB.

    Temporarily swaps procedural Cycles metal node links for direct PBR Base Color / Roughness
    values so glTF 2.0 preserves rich brass, bronze, and dark cast-iron colors cleanly, then
    restores the procedural Cycles node graph immediately after export.
    """
    pbr_overrides = {
        "brass": ((0.58, 0.30, 0.11, 1.0), 0.28),
        "brass_dark": ((0.35, 0.17, 0.065, 1.0), 0.38),
        "iron": ((0.105, 0.118, 0.125, 1.0), 0.48),
        "iron_dark": ((0.038, 0.042, 0.046, 1.0), 0.58),
    }
    saved_links = []
    for key, (col, rough) in pbr_overrides.items():
        mat = mats.get(key)
        if not mat or not mat.node_tree:
            continue
        nt = mat.node_tree
        bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if not bsdf:
            continue
        for inp_name, val in (("Base Color", col), ("Roughness", rough)):
            inp = bsdf.inputs.get(inp_name)
            if not inp:
                continue
            for lk in list(inp.links):
                saved_links.append((nt, lk.from_socket, inp))
                nt.links.remove(lk)
            inp.default_value = val

    prev_action = arm_obj.animation_data.action
    prev_mutes = [t.mute for t in arm_obj.animation_data.nla_tracks]
    try:
        arm_obj.animation_data.action = None
        for t in arm_obj.animation_data.nla_tracks:
            t.mute = False

        bpy.ops.object.select_all(action="DESELECT")
        for obj in mech_col.objects:
            obj.select_set(True)

        bpy.ops.export_scene.gltf(
            filepath=out_path,
            export_format="GLB",
            use_selection=True,
            export_animations=True,
            export_animation_mode="NLA_TRACKS",
            export_anim_slide_to_zero=True,
            export_force_sampling=True,
            export_materials="EXPORT",
            export_apply=False,
        )
        bpy.ops.object.select_all(action="DESELECT")
    finally:
        for t, m in zip(arm_obj.animation_data.nla_tracks, prev_mutes):
            t.mute = m
        arm_obj.animation_data.action = prev_action
        for nt, from_sock, to_sock in saved_links:
            nt.links.new(from_sock, to_sock)


def main():
    clear_scene()

    # Organized Collections
    scene_root = bpy.context.scene.collection
    mech_col = bpy.data.collections.new("Mech")
    fx_col = bpy.data.collections.new("SteamFX")
    studio_col = bpy.data.collections.new("Studio")
    scene_root.children.link(mech_col)
    scene_root.children.link(fx_col)
    scene_root.children.link(studio_col)

    mats = create_mech_materials()
    bone_parts, meta = build_all_mech_parts(mats, mech_col, fx_col)
    arm_obj = create_armature_and_parent(bone_parts, meta, mech_col)
    create_all_mech_animations(arm_obj, bone_parts, meta, mats, fps=24)
    setup_world_and_lighting(studio_col, mats["floor"])

    # Verify mesh stats
    total_verts = sum(len(o.data.vertices) for o in mech_col.objects if o.type == "MESH")
    total_faces = sum(len(o.data.polygons) for o in mech_col.objects if o.type == "MESH")
    print(f"[BUILD] Mech built: {len(mech_col.objects)} objects, {total_verts} verts, {total_faces} faces")

    # Pack images and save .blend
    bpy.ops.file.pack_all()
    blend_path = os.path.join(SCRIPT_DIR, "steampunk_mech.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[BUILD] Saved {blend_path}")

    # Export game-ready multi-action GLB (Idle, Walk, Run, Jump, Attack)
    glb_path = os.path.join(SCRIPT_DIR, "steampunk_mech.glb")
    export_clean_glb(mech_col, arm_obj, mats, glb_path)
    print(f"[BUILD] Exported {glb_path}")

    # Refresh index.html model catalog automatically if scan_models.py exists
    scanner = os.path.join(SCRIPT_DIR, "scan_models.py")
    if os.path.exists(scanner):
        import importlib.util
        spec = importlib.util.spec_from_file_location("scan_models", scanner)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mod.scan_and_write(SCRIPT_DIR)


if __name__ == "__main__":
    main()
