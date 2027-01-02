"""Master build script: creates the 3D Flame-Haired Dwarf Warrior, rig, 5 animations
(Idle, Walk, Run, Jump, Attack), saves dwarf_warrior.blend, exports multi-action
dwarf_warrior.glb, and refreshes index.html's model catalog!

Run via Blender CLI:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python blender/build_dwarf.py
"""

import os
import sys
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from dwarf_materials import create_dwarf_materials, DWARF_GLB_PBR
from dwarf_parts import build_all_dwarf_parts
from dwarf_rig_animate import create_dwarf_armature, create_all_dwarf_animations


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def setup_studio(studio_col, floor_mat):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 44
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = -0.18

    world = bpy.data.worlds.new("DwarfStudioWorld")
    scene.world = world
    if world.node_tree is None:
        world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.88, 0.86, 0.82, 1.0)
    bg.inputs["Strength"].default_value = 0.42
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])

    bpy.ops.mesh.primitive_plane_add(size=20.0, location=(0.0, 0.0, 0.0))
    floor = bpy.context.active_object
    floor.name = "Studio_Floor"
    floor.data.materials.append(floor_mat)
    for col in list(floor.users_collection):
        col.objects.unlink(floor)
    studio_col.objects.link(floor)

    def add_area(name, loc, tgt, energy, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = Vector(loc)
        lo.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        studio_col.objects.link(lo)

    add_area("Key_Light", (-3.2, -4.0, 4.2), (0, 0, 1.15), 980.0, 2.2, (1.0, 0.94, 0.86))
    add_area("Fill_Light", (4.0, -3.2, 2.4), (0, 0, 1.1), 320.0, 3.2, (0.82, 0.90, 1.0))
    add_area("Rim_Light", (2.0, 4.2, 3.8), (0, 0, 1.25), 820.0, 2.0, (1.0, 0.86, 0.72))

    cam_data = bpy.data.cameras.new("HeroCamera")
    cam_data.lens = 52.0
    cam_obj = bpy.data.objects.new("HeroCamera", cam_data)
    cam_pos = Vector((-1.45, -3.95, 1.75))
    cam_tgt = Vector((0.02, 0.0, 1.08))
    cam_obj.location = cam_pos
    cam_obj.rotation_euler = (cam_tgt - cam_pos).to_track_quat("-Z", "Y").to_euler()
    studio_col.objects.link(cam_obj)
    scene.camera = cam_obj


def export_multi_action_glb(char_col, arm_obj, mats, out_path):
    """Export the Dwarf Warrior + ALL 5 NLA animations with clean PBR colors preserved."""
    saved_links = []
    for key, (col, met, rough) in DWARF_GLB_PBR.items():
        mat = mats.get(key)
        if not mat or not mat.node_tree:
            continue
        nt = mat.node_tree
        bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if not bsdf:
            continue
        for inp_name, val in (("Base Color", col), ("Metallic", met), ("Roughness", rough)):
            inp = bsdf.inputs.get(inp_name)
            if not inp:
                continue
            for lk in list(inp.links):
                saved_links.append((nt, lk.from_socket, inp))
                nt.links.remove(lk)
            inp.default_value = val

    # Unmute NLA tracks and clear active action temporarily so glTF exports EVERY NLA track cleanly!
    prev_action = arm_obj.animation_data.action
    prev_mutes = [t.mute for t in arm_obj.animation_data.nla_tracks]
    try:
        arm_obj.animation_data.action = None
        for t in arm_obj.animation_data.nla_tracks:
            t.mute = False

        bpy.ops.object.select_all(action="DESELECT")
        for obj in char_col.objects:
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

    root_col = bpy.context.scene.collection
    char_col = bpy.data.collections.new("DwarfWarrior")
    studio_col = bpy.data.collections.new("Studio")
    root_col.children.link(char_col)
    root_col.children.link(studio_col)

    mats = create_dwarf_materials()
    bone_parts = build_all_dwarf_parts(mats, char_col)
    arm_obj = create_dwarf_armature(bone_parts, char_col)
    create_all_dwarf_animations(arm_obj, bone_parts, fps=24)
    setup_studio(studio_col, mats["floor"])

    total_verts = sum(len(o.data.vertices) for o in char_col.objects if o.type == "MESH")
    total_faces = sum(len(o.data.polygons) for o in char_col.objects if o.type == "MESH")
    print(f"[BUILD] Dwarf Warrior built: {len(char_col.objects)} objects, {total_verts} verts, {total_faces} faces")

    blend_path = os.path.join(SCRIPT_DIR, "dwarf_warrior.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[BUILD] Saved {blend_path}")

    glb_path = os.path.join(SCRIPT_DIR, "dwarf_warrior.glb")
    export_multi_action_glb(char_col, arm_obj, mats, glb_path)
    print(f"[BUILD] Exported {glb_path}")

    # Refresh index.html model catalog automatically!
    scanner = os.path.join(SCRIPT_DIR, "scan_models.py")
    if os.path.exists(scanner):
        import importlib.util
        spec = importlib.util.spec_from_file_location("scan_models", scanner)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        mod.scan_and_write(SCRIPT_DIR)


if __name__ == "__main__":
    main()
