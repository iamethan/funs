"""Armature rigging and 5-action animation suite for the Flame-Haired Dwarf Warrior:
  1. Idle   (48f / 2.00s) - Heroic hammer-and-shield battle breathing stance
  2. Walk   (28f / 1.17s) - Sturdy swaggering dwarf march
  3. Run    (20f / 0.83s) - Charging forward battle sprint with flight phase
  4. Jump   (36f / 1.50s) - Crouch anticipation, triumphant airborne leap & heavy landing
  5. Attack (40f / 1.67s) - 2-hit Shield Bash + Overhead Crushing Warhammer Smash combo
"""

import math
import bpy
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree


def _get_fcurves(id_obj):
    ad = id_obj.animation_data
    if not ad or not ad.action:
        return []
    act = ad.action
    if hasattr(act, "layers") and len(act.layers) > 0:
        out = []
        slot = getattr(ad, "action_slot", None)
        for layer in act.layers:
            for strip in layer.strips:
                if slot is not None:
                    cb = strip.channelbag(slot)
                    if cb:
                        out.extend(cb.fcurves)
                elif hasattr(strip, "channelbags"):
                    for cb in strip.channelbags:
                        out.extend(cb.fcurves)
        return out
    if hasattr(act, "fcurves"):
        return list(act.fcurves)
    return []


def _add_bone(ebs, name, head, tail, parent=None, align_z=(0, -1, 0)):
    eb = ebs.new(name)
    eb.head = Vector(head)
    eb.tail = Vector(tail)
    if parent is not None:
        eb.parent = parent
        eb.use_connect = False
    eb.align_roll(Vector(align_z))
    return eb


def create_dwarf_armature(bone_parts, char_col):
    """Create DwarfWarrior_Rig and rigidly bone-parent all parts cleanly."""
    arm_data = bpy.data.armatures.new("DwarfWarrior_Armature")
    arm_data.display_type = "STICK"
    arm_obj = bpy.data.objects.new("DwarfWarrior_Rig", arm_data)
    char_col.objects.link(arm_obj)

    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    ebs = arm_data.edit_bones

    # Upward axial bones (local +Y = +Z, local +Z = -Y forward, local +X = +X)
    # -> rot_x > 0 tilts FORWARD (-Y)!
    root = _add_bone(ebs, "Root", (0, 0, 0.0), (0, 0, 0.25), None, (0, -1, 0))
    pelvis = _add_bone(ebs, "Pelvis", (0, 0, 0.68), (0, 0, 0.84), root, (0, -1, 0))
    spine = _add_bone(ebs, "Spine", (0, 0, 0.84), (0, 0, 1.32), pelvis, (0, -1, 0))
    head = _add_bone(ebs, "Head", (0, 0.0, 1.32), (0, 0.0, 1.80), spine, (0, -1, 0))
    _add_bone(ebs, "Topknot", (0, 0.03, 1.835), (0.28, 0.08, 2.16), head, (0, -1, 0))
    # Beard hangs down from lower face (local +Y = -Z, local +Z = -Y -> rot_x > 0 swings beard forward)
    _add_bone(ebs, "Beard", (0, -0.24, 1.38), (0, -0.33, 0.90), head, (0, -1, 0))

    # Articulated Tasset flaps under Pelvis (local +Y = -Z -> rot_x > 0 lifts forward, rot_z > 0 lifts +X Left!)
    _add_bone(ebs, "Tasset.F", (0.0, -0.355, 0.77), (0.0, -0.44, 0.49), pelvis, (0, -1, 0))
    _add_bone(ebs, "Tasset.L", (0.39, -0.10, 0.77), (0.51, -0.16, 0.51), pelvis, (0, -1, 0))
    _add_bone(ebs, "Tasset.R", (-0.39, -0.10, 0.77), (-0.51, -0.16, 0.51), pelvis, (0, -1, 0))
    _add_bone(ebs, "Tasset.B", (0.0, 0.335, 0.77), (0.0, 0.43, 0.50), pelvis, (0, -1, 0))

    # Pauldrons & Arms (downward limbs: local +Y = -Z, local +Z = -Y, local +X = -X)
    # -> rot_x > 0 swings FORWARD (-Y)
    # -> rot_z < 0 abducts Right (-X) outward; rot_z > 0 abducts Left (+X) outward!
    for side, label in ((1, "L"), (-1, "R")):
        _add_bone(ebs, f"Pauldron.{label}", (side * 0.44, 0.01, 1.22), (side * 0.44, 0.01, 1.44), spine, (0, -1, 0))
        ua = _add_bone(ebs, f"UpperArm.{label}", (side * 0.48, 0.01, 1.18), (side * 0.58, 0.02, 0.88), spine, (0, -1, 0))
        fa = _add_bone(ebs, f"Forearm.{label}", (side * 0.58, 0.02, 0.88), (side * 0.61, -0.02, 0.58), ua, (0, -1, 0))
        _add_bone(ebs, f"Hand.{label}", (side * 0.61, -0.02, 0.58), (side * 0.61, -0.02, 0.42), fa, (0, -1, 0))

        # Legs
        th = _add_bone(ebs, f"Thigh.{label}", (side * 0.24, 0.0, 0.66), (side * 0.25, -0.01, 0.42), pelvis, (0, -1, 0))
        sh = _add_bone(ebs, f"Shin.{label}", (side * 0.25, -0.01, 0.42), (side * 0.25, 0.0, 0.16), th, (0, -1, 0))
        # Foot points FORWARD (-Y), align_z = +Z -> rot_x > 0 pitches toe UP!
        _add_bone(ebs, f"Foot.{label}", (side * 0.25, 0.0, 0.16), (side * 0.25, -0.26, 0.16), sh, (0, 0, 1))

    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.context.view_layer.update()

    for pb in arm_obj.pose.bones:
        pb.rotation_mode = "XYZ"

    # Rigidly parent every mesh part to its bone while preserving exact world transform
    for bone_name, objs in bone_parts.items():
        bone = arm_obj.data.bones[bone_name]
        bone_tail_world = arm_obj.matrix_world @ bone.matrix_local @ Matrix.Translation((0.0, bone.length, 0.0))
        inv_m = bone_tail_world.inverted()
        for obj in objs:
            orig_pos = obj.matrix_world.translation.copy()
            obj.parent = arm_obj
            obj.parent_type = "BONE"
            obj.parent_bone = bone_name
            obj.matrix_parent_inverse = inv_m
            bpy.context.view_layer.update()
            err = (obj.matrix_world.translation - orig_pos).length
            if err > 1e-4:
                raise RuntimeError(f"Parenting drift on {obj.name} -> {bone_name}: {err:.6f}")

    return arm_obj


# ---------------------------------------------------------------------------
# SMOOTH CURVE & POSE HELPERS
# ---------------------------------------------------------------------------
def _eval_periodic(phase, keyframes):
    """C1 smooth periodic Catmull-Rom interpolation over phase in [0, 1)."""
    p = phase % 1.0
    n = len(keyframes)
    idx = n - 1
    for i in range(n):
        if keyframes[i][0] <= p:
            idx = i
        else:
            break

    def kv(k):
        w = k // n
        t, v = keyframes[k % n]
        return t + w, v

    t0, v0 = kv(idx - 1)
    t1, v1 = kv(idx)
    t2, v2 = kv(idx + 1)
    t3, v3 = kv(idx + 2)
    dt = max(t2 - t1, 1e-6)
    u = (p - t1) / dt
    m1 = ((v2 - v0) / max(t2 - t0, 1e-6)) * dt
    m2 = ((v3 - v1) / max(t3 - t1, 1e-6)) * dt
    u2 = u * u
    u3 = u2 * u
    return (2 * u3 - 3 * u2 + 1) * v1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * v2 + (u3 - u2) * m2


def _eval_piecewise_smooth(u, keyframes):
    """Smooth Hermite/cosine interpolation over clamped non-wrapping timeline u in [0, 1]."""
    u = max(0.0, min(1.0, u))
    if u <= keyframes[0][0]:
        return keyframes[0][1]
    if u >= keyframes[-1][0]:
        return keyframes[-1][1]
    for i in range(len(keyframes) - 1):
        t0, v0 = keyframes[i]
        t1, v1 = keyframes[i + 1]
        if t0 <= u <= t1:
            s = (u - t0) / max(t1 - t0, 1e-6)
            # Smoothstep for punchy ease-in/ease-out
            sm = s * s * (3.0 - 2.0 * s)
            return v0 + (v1 - v0) * sm
    return keyframes[-1][1]


def _set_rot(pb, name, rx=0.0, ry=0.0, rz=0.0):
    pb[name].rotation_euler = Euler((math.radians(rx), math.radians(ry), math.radians(rz)), "XYZ")


def _reset_pose(pb):
    for b in pb:
        b.location = Vector((0, 0, 0))
        b.rotation_euler = Euler((0, 0, 0), "XYZ")
        b.scale = Vector((1, 1, 1))


def _lowest_world_z(obj, depsgraph):
    eval_obj = obj.evaluated_get(depsgraph)
    mesh = eval_obj.to_mesh()
    mw = eval_obj.matrix_world
    min_z = min((mw @ v.co).z for v in mesh.vertices)
    eval_obj.to_mesh_clear()
    return min_z


def _world_bvh(obj, depsgraph):
    """Build a world-space BVHTree of an evaluated mesh object for exact collision checks."""
    eval_obj = obj.evaluated_get(depsgraph)
    mesh = eval_obj.to_mesh()
    mw = eval_obj.matrix_world
    verts = [mw @ v.co for v in mesh.vertices]
    polys = [tuple(p.vertices) for p in mesh.polygons]
    eval_obj.to_mesh_clear()
    return BVHTree.FromPolygons(verts, polys)


def _auto_flare_tassets(pb, phase_flutter=0.0, air_lift=0.0):
    """Dynamically animate all 4 battle-skirt tassets to swing with thigh motion, stride & air inertia!"""
    th_l_x = math.degrees(pb["Thigh.L"].rotation_euler.x)
    th_r_x = math.degrees(pb["Thigh.R"].rotation_euler.x)
    th_l_z = math.degrees(pb["Thigh.L"].rotation_euler.z)
    th_r_z = math.degrees(pb["Thigh.R"].rotation_euler.z)

    # Front flap rides forward cleanly ahead of whichever thigh lifts forward + subtle sway
    max_fwd = max(0.0, th_l_x, th_r_x)
    front_rx = min(58.0, 6.0 + max_fwd * 0.78 + air_lift * 16.0 + phase_flutter * 3.0)
    front_rz = (th_l_x - th_r_x) * 0.14
    _set_rot(pb, "Tasset.F", rx=front_rx, ry=0.0, rz=front_rz)

    # Rear flap lifts backward cleanly when either leg kicks back during Walk / Run!
    max_back = max(0.0, -th_l_x, -th_r_x)
    back_rx = -min(52.0, 6.0 + max_back * 0.95 + air_lift * 14.0 + phase_flutter * 2.5)
    back_rz = (th_r_x - th_l_x) * 0.12
    _set_rot(pb, "Tasset.B", rx=back_rx, ry=0.0, rz=back_rz)

    # Left & Right side flaps swing gently forward/back AND flare outward following each thigh!
    l_rx = th_l_x * (0.58 if th_l_x >= 0 else 0.25) + 4.0
    l_rz = max(14.0, th_l_z * 1.15 + max(0.0, th_l_x) * 0.45 + max(0.0, -th_l_x) * 0.35 + air_lift * 16.0 + phase_flutter * 3.0)
    _set_rot(pb, "Tasset.L", rx=l_rx, ry=0.0, rz=min(62.0, l_rz))

    r_rx = th_r_x * (0.58 if th_r_x >= 0 else 0.25) + 4.0
    r_rz = -max(14.0, abs(th_r_z) * 1.15 + max(0.0, th_r_x) * 0.45 + max(0.0, -th_r_x) * 0.35 + air_lift * 16.0 + phase_flutter * 3.0)
    _set_rot(pb, "Tasset.R", rx=r_rx, ry=0.0, rz=max(-62.0, r_rz))


def _resolve_tasset_collisions(pb, bone_parts):
    """Exact triangle-level BVH check: flare any tasset flap cleanly OUTWARD away from Thigh/Shin!"""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    depsgraph.update()
    leg_objs = (
        bone_parts["Thigh.L"][0],
        bone_parts["Shin.L"][0],
        bone_parts["Thigh.R"][0],
        bone_parts["Shin.R"][0],
    )
    leg_bvhs = [_world_bvh(o, depsgraph) for o in leg_objs]

    # Push purely outward along each flap's natural hinge axis:
    #  Tasset.L -> +rz (outward +X), Tasset.R -> -rz (outward -X),
    #  Tasset.F -> +rx (forward -Y), Tasset.B -> -rx (backward +Y)!
    checks = [
        ("Tasset.L", bone_parts["Tasset.L"][0], 0.0, 3.0),
        ("Tasset.R", bone_parts["Tasset.R"][0], 0.0, -3.0),
        ("Tasset.F", bone_parts["Tasset.F"][0], 3.0, 0.0),
        ("Tasset.B", bone_parts["Tasset.B"][0], -3.0, 0.0),
    ]
    for bname, tobj, drx, drz in checks:
        pushed = False
        for _ in range(24):
            tbvh = _world_bvh(tobj, depsgraph)
            hit = any(len(tbvh.overlap(lbvh)) > 0 for lbvh in leg_bvhs)
            if not hit:
                break
            pushed = True
            e = pb[bname].rotation_euler
            pb[bname].rotation_euler = Euler(
                (e.x + math.radians(drx), e.y, e.z + math.radians(drz)),
                "XYZ",
            )
            depsgraph.update()
        if pushed:
            e = pb[bname].rotation_euler
            pb[bname].rotation_euler = Euler(
                (e.x + math.radians(drx * 0.8), e.y, e.z + math.radians(drz * 0.8)),
                "XYZ",
            )
            depsgraph.update()


def _bake_action_to_nla(arm_obj, bone_parts, name, num_frames, pose_fn):
    """Evaluate pose_fn(pb, t) across frames 1..num_frames+1, calibrate ground Z, keyframe, and push to NLA.

    All actions are strictly IN-PLACE: horizontal Pelvis X and Y remain locked at (0.0, 0.0)
    so game code controls world movement speed cleanly without root drift.
    """
    pb = arm_obj.pose.bones
    foot_l = bone_parts["Foot.L"][0]
    foot_r = bone_parts["Foot.R"][0]

    act = bpy.data.actions.new(name=name)
    if arm_obj.animation_data is None:
        arm_obj.animation_data_create()
    arm_obj.animation_data.action = act

    for frame in range(1, num_frames + 2):
        # Frame num_frames+1 wraps cleanly to t=0.0 for seamless looping!
        u = (frame - 1) / float(num_frames)
        t_loop = 0.0 if frame == num_frames + 1 else u
        _reset_pose(pb)
        _sway_x, _sway_y, target_clearance = pose_fn(pb, t_loop, u)
        flutter = math.sin(t_loop * 4.0 * math.pi)
        air_lift = min(1.0, target_clearance / 0.5)
        _auto_flare_tassets(pb, phase_flutter=flutter, air_lift=air_lift)

        # Strictly lock horizontal offset to (0, 0); only calibrate vertical Z (Pelvis local +Y = world +Z)
        pb["Pelvis"].location = Vector((0.0, 0.0, 0.0))
        depsgraph = bpy.context.evaluated_depsgraph_get()
        depsgraph.update()
        min_z = min(_lowest_world_z(foot_l, depsgraph), _lowest_world_z(foot_r, depsgraph))
        dz = target_clearance - min_z
        pb["Pelvis"].location = Vector((0.0, dz, 0.0))
        # Exact BVH triangle collision check guaranteeing ZERO thigh/knee clipping on every single frame!
        _resolve_tasset_collisions(pb, bone_parts)

        for bname in pb.keys():
            if bname == "Root":
                continue
            b = pb[bname]
            b.keyframe_insert(data_path="rotation_euler", frame=frame)
            if bname == "Pelvis":
                b.keyframe_insert(data_path="location", frame=frame)

    for fc in _get_fcurves(arm_obj):
        for kp in fc.keyframe_points:
            kp.interpolation = "BEZIER"
            kp.handle_left_type = "AUTO_CLAMPED"
            kp.handle_right_type = "AUTO_CLAMPED"

    # Push onto a dedicated NLA track so glTF exports ALL 5 clips cleanly!
    trk = arm_obj.animation_data.nla_tracks.new()
    trk.name = name
    strip = trk.strips.new(name, 1, act)
    strip.action_frame_start = 1
    strip.action_frame_end = num_frames + 1
    if hasattr(strip, "action_slot") and arm_obj.animation_data.action_slot is not None:
        strip.action_slot = arm_obj.animation_data.action_slot
    trk.mute = True
    return act


# ---------------------------------------------------------------------------
# BASE HEROIC COMBAT STANCE (used by Idle, Jump start/end, and Attack start/end!)
# ---------------------------------------------------------------------------
def _apply_combat_ready_pose(pb, breath=0.0):
    """Exact iconic Dwarf Hammer & Shield battle stance matching the reference image!"""
    # Wide, grounded, knees-bent heroic dwarf stance
    _set_rot(pb, "Pelvis", rx=8.0 + breath * 1.2, ry=-12.0, rz=0.0)
    _set_rot(pb, "Spine", rx=6.0 + breath * 2.2, ry=8.0, rz=0.0)
    _set_rot(pb, "Head", rx=-10.0 - breath * 1.8, ry=4.0, rz=0.0)

    # Legs splayed firmly into powerful wide dwarf stance
    _set_rot(pb, "Thigh.R", rx=24.0 + breath * 2.0, ry=-14.0, rz=-16.0)
    _set_rot(pb, "Shin.R", rx=-34.0 - breath * 2.5, ry=0.0, rz=0.0)
    _set_rot(pb, "Foot.R", rx=10.0 + breath * 0.5, ry=0.0, rz=0.0)

    _set_rot(pb, "Thigh.L", rx=18.0 + breath * 2.0, ry=16.0, rz=16.0)
    _set_rot(pb, "Shin.L", rx=-28.0 - breath * 2.5, ry=0.0, rz=0.0)
    _set_rot(pb, "Foot.L", rx=10.0 + breath * 0.5, ry=0.0, rz=0.0)

    # Right Arm (-X): Raised heroically UP-AND-OUT on viewer's left, clearing head completely like artwork!
    _set_rot(pb, "Pauldron.R", rx=14.0, ry=0.0, rz=18.0 + breath * 2.0)
    _set_rot(pb, "UpperArm.R", rx=84.0 + breath * 3.0, ry=58.0, rz=-20.0 - breath * 1.5)
    _set_rot(pb, "Forearm.R", rx=62.0 + breath * 3.0, ry=18.0, rz=14.0)
    _set_rot(pb, "Hand.R", rx=-10.0 + breath * 2.0, ry=16.0, rz=24.0)

    # Left Arm (+X): Holding snug strapped Heater Shield upright across front-left flank!
    _set_rot(pb, "Pauldron.L", rx=6.0, ry=0.0, rz=-8.0 - breath * 1.5)
    _set_rot(pb, "UpperArm.L", rx=14.0 + breath * 1.5, ry=28.0, rz=16.0)
    _set_rot(pb, "Forearm.L", rx=24.0 - breath * 1.5, ry=0.0, rz=-8.0)
    _set_rot(pb, "Hand.L", rx=0.0, ry=0.0, rz=0.0)

    # Secondary lively bounce on flaming topknot & beard
    _set_rot(pb, "Topknot", rx=-6.0 + breath * 6.0, ry=0.0, rz=breath * 4.5)
    _set_rot(pb, "Beard", rx=4.0 + breath * 3.0, ry=0.0, rz=0.0)


# ---------------------------------------------------------------------------
# 1. IDLE (待机 — 48 frames / 2.00s)
# ---------------------------------------------------------------------------
def _pose_idle(pb, t, _u):
    w = math.sin(t * 2.0 * math.pi)
    w2 = math.sin((t - 0.12) * 2.0 * math.pi)
    _apply_combat_ready_pose(pb, breath=w)
    # Subtle vigilant glance & lively flame flicker
    pb["Head"].rotation_euler.y += math.radians(5.5 * math.sin(t * 2.0 * math.pi))
    pb["Topknot"].rotation_euler.x += math.radians(5.0 * math.sin(t * 4.0 * math.pi))
    pb["Topknot"].rotation_euler.z += math.radians(4.0 * w2)
    # Strictly in-place (horizontal center stays locked at (0, 0))
    return 0.0, 0.0, 0.0


# ---------------------------------------------------------------------------
# 2. WALK (行走 — 28 frames / 1.17s)
# ---------------------------------------------------------------------------
def _walk_leg(phase):
    thigh = _eval_periodic(phase, [
        (0.00, 32.0),   # Heel strike
        (0.18, 12.0),   # Mid-stance
        (0.45, -24.0),  # Push-off
        (0.68, -4.0),   # Passing fold
        (0.86, 36.0),   # Forward reach
    ])
    shin = _eval_periodic(phase, [
        (0.00, -14.0),
        (0.18, -22.0),
        (0.45, -18.0),
        (0.68, -56.0),  # Snappy knee lift
        (0.88, -20.0),
    ])
    foot = _eval_periodic(phase, [
        (0.00, 12.0),
        (0.16, 0.0),
        (0.45, -18.0),
        (0.70, 4.0),
        (0.90, 12.0),
    ])
    return thigh, shin, foot


def _pose_walk(pb, t, _u):
    t_half = (t * 2.0) % 1.0
    th_l, sh_l, ft_l = _walk_leg(t)
    th_r, sh_r, ft_r = _walk_leg((t + 0.5) % 1.0)

    _set_rot(pb, "Thigh.L", rx=th_l, ry=6.0, rz=8.0)
    _set_rot(pb, "Shin.L", rx=sh_l)
    _set_rot(pb, "Foot.L", rx=ft_l)

    _set_rot(pb, "Thigh.R", rx=th_r, ry=-6.0, rz=-8.0)
    _set_rot(pb, "Shin.R", rx=sh_r)
    _set_rot(pb, "Foot.R", rx=ft_r)

    # Proud stocky dwarf waddle & counter-twist!
    _set_rot(pb, "Pelvis",
             rx=8.0 + 2.5 * math.sin(t_half * 2.0 * math.pi),
             ry=10.0 * math.cos(t * 2.0 * math.pi),
             rz=6.5 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Spine",
             rx=6.0 + 2.0 * math.sin((t_half - 0.12) * 2.0 * math.pi),
             ry=-14.0 * math.cos(t * 2.0 * math.pi),
             rz=-5.0 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Head",
             rx=-10.0 - 2.0 * math.sin((t_half - 0.2) * 2.0 * math.pi),
             ry=4.0 * math.cos(t * 2.0 * math.pi),
             rz=-2.0 * math.sin(t * 2.0 * math.pi))

    # Right arm (Warhammer): carried proudly outward-right swinging cleanly outside torso!
    arm_r_sw = 26.0 * math.cos(t * 2.0 * math.pi)
    _set_rot(pb, "Pauldron.R", rx=arm_r_sw * 0.2, rz=12.0)
    _set_rot(pb, "UpperArm.R", rx=20.0 + arm_r_sw, ry=46.0, rz=-20.0)
    _set_rot(pb, "Forearm.R", rx=48.0 + arm_r_sw * 0.35, ry=10.0, rz=8.0)
    _set_rot(pb, "Hand.R", rx=-6.0 + arm_r_sw * 0.2, ry=10.0, rz=14.0)

    # Left arm (Shield): upright guarded march rhythm opposite Left leg
    arm_l_sw = -18.0 * math.cos(t * 2.0 * math.pi)
    _set_rot(pb, "Pauldron.L", rx=arm_l_sw * 0.2, rz=-6.0)
    _set_rot(pb, "UpperArm.L", rx=12.0 + arm_l_sw, ry=24.0, rz=14.0)
    _set_rot(pb, "Forearm.L", rx=24.0 + arm_l_sw * 0.20, ry=0.0, rz=-6.0)
    _set_rot(pb, "Hand.L", rx=0.0)

    # Bouncy flame topknot & beard!
    _set_rot(pb, "Topknot",
             rx=-10.0 + 10.0 * math.sin((t_half - 0.22) * 2.0 * math.pi),
             rz=6.0 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Beard", rx=12.0 + 5.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))

    # Strictly in-place Walk (game code drives horizontal world velocity!)
    return 0.0, 0.0, 0.0  # Walk stays firmly grounded at Z = 0!


# ---------------------------------------------------------------------------
# 3. RUN (奔跑 — 20 frames / 0.83s)
# ---------------------------------------------------------------------------
def _run_leg(phase):
    thigh = _eval_periodic(phase, [
        (0.00, 40.0),   # Heel strike
        (0.14, 16.0),   # Weight squash
        (0.38, -38.0),  # Explosive rear push-off!
        (0.58, -14.0),  # Rebound
        (0.78, 48.0),   # High knee drive!
    ])
    shin = _eval_periodic(phase, [
        (0.00, -18.0),
        (0.14, -38.0),
        (0.38, -16.0),
        (0.58, -86.0),  # Snappy high heel kick!
        (0.82, -45.0),
    ])
    foot = _eval_periodic(phase, [
        (0.00, 14.0),
        (0.14, -2.0),
        (0.38, -28.0),  # Strong toe push-off
        (0.60, -12.0),
        (0.84, 12.0),
    ])
    return thigh, shin, foot


def _pose_run(pb, t, _u):
    t_half = (t * 2.0) % 1.0
    th_l, sh_l, ft_l = _run_leg(t)
    th_r, sh_r, ft_r = _run_leg((t + 0.5) % 1.0)

    _set_rot(pb, "Thigh.L", rx=th_l, ry=4.0, rz=10.0)
    _set_rot(pb, "Shin.L", rx=sh_l)
    _set_rot(pb, "Foot.L", rx=ft_l)

    _set_rot(pb, "Thigh.R", rx=th_r, ry=-4.0, rz=-10.0)
    _set_rot(pb, "Shin.R", rx=sh_r)
    _set_rot(pb, "Foot.R", rx=ft_r)

    # Aggressive charging forward dwarf lean!
    _set_rot(pb, "Pelvis",
             rx=14.0 + 3.5 * math.sin(t_half * 2.0 * math.pi),
             ry=12.0 * math.cos(t * 2.0 * math.pi),
             rz=5.5 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Spine",
             rx=14.0 + 4.0 * math.sin((t_half - 0.15) * 2.0 * math.pi),
             ry=-20.0 * math.cos(t * 2.0 * math.pi),
             rz=-4.5 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Head",
             rx=-20.0 - 3.0 * math.sin((t_half - 0.2) * 2.0 * math.pi),
             ry=8.0 * math.cos(t * 2.0 * math.pi))

    # Right arm (Warhammer): vigorous charging pump cleanly clear outside right shoulder!
    arm_r = 44.0 * math.cos(t * 2.0 * math.pi)
    _set_rot(pb, "Pauldron.R", rx=arm_r * 0.22, rz=14.0)
    _set_rot(pb, "UpperArm.R", rx=22.0 + arm_r, ry=48.0, rz=-22.0)
    _set_rot(pb, "Forearm.R", rx=56.0 + 16.0 * math.cos(t * 2.0 * math.pi), ry=12.0, rz=10.0)
    _set_rot(pb, "Hand.R", rx=-8.0 + 10.0 * math.cos(t * 2.0 * math.pi), ry=10.0, rz=16.0)

    # Left arm (Heater Shield): braced upright forward like a charging battering ram!
    arm_l = -20.0 * math.cos(t * 2.0 * math.pi)
    _set_rot(pb, "Pauldron.L", rx=arm_l * 0.2, rz=-8.0)
    _set_rot(pb, "UpperArm.L", rx=22.0 + arm_l, ry=32.0, rz=14.0)
    _set_rot(pb, "Forearm.L", rx=28.0 + arm_l * 0.20, ry=0.0, rz=-6.0)
    _set_rot(pb, "Hand.L", rx=0.0)

    # Flame topknot streams boldly backward & whips with every step!
    _set_rot(pb, "Topknot",
             rx=-28.0 + 14.0 * math.sin((t_half - 0.25) * 2.0 * math.pi),
             rz=9.0 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Beard", rx=18.0 + 8.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))

    # Clear flight phase right after push-off!
    clearance = _eval_periodic(t_half, [
        (0.00, 0.000),
        (0.18, 0.000),
        (0.40, 0.000),
        (0.58, 0.055),
        (0.74, 0.115),  # Airborne sprint apex!
        (0.88, 0.050),
    ])
    # Strictly in-place Run (game code drives horizontal world velocity!)
    return 0.0, 0.0, clearance


# ---------------------------------------------------------------------------
# 4. JUMP (跳跃 — 36 frames / 1.50s)
# ---------------------------------------------------------------------------
def _pose_jump(pb, _t, u):
    # u in [0, 1]:
    #  0.00       : Ready stance
    #  0.20       : Deep coiled anticipation crouch
    #  0.34       : Explosive liftoff extension
    #  0.54       : Airborne heroic apex (hammer raised high, knees tucked!)
    #  0.72       : Descending, legs reaching for ground
    #  0.82       : Heavy impact landing squash!
    #  1.00       : Recovered cleanly back to ready stance
    _apply_combat_ready_pose(pb, breath=0.0)

    # Ground clearance (parabolic jump arc!)
    clearance = _eval_piecewise_smooth(u, [
        (0.00, 0.00),
        (0.24, 0.00),   # Planted during anticipation crouch
        (0.35, 0.30),   # Rising fast
        (0.53, 0.68),   # Heroic jump apex!
        (0.70, 0.24),   # Dropping back down
        (0.78, 0.00),   # Touchdown!
        (1.00, 0.00),
    ])

    # Leg crouch -> launch snap -> air tuck -> landing squash
    th_x = _eval_piecewise_smooth(u, [
        (0.00, 22.0),
        (0.20, 56.0),   # Deep coil!
        (0.34, -10.0),  # Explosive leg push extension!
        (0.53, 46.0),   # Heroic airborne knee tuck!
        (0.73, 18.0),   # Reaching down for landing
        (0.83, 52.0),   # Heavy landing absorb squash!
        (1.00, 22.0),
    ])
    sh_x = _eval_piecewise_smooth(u, [
        (0.00, -32.0),
        (0.20, -86.0),  # Deep knee bend crouch!
        (0.34, -12.0),  # Straightened push-off
        (0.53, -84.0),  # Tucked heels in mid-air!
        (0.73, -24.0),  # Extending for touchdown
        (0.83, -80.0),  # Deep landing shock absorption!
        (1.00, -32.0),
    ])
    ft_x = _eval_piecewise_smooth(u, [
        (0.00, 10.0),
        (0.20, 28.0),
        (0.34, -30.0),  # Pointed toes launching off!
        (0.53, -18.0),
        (0.73, 14.0),
        (0.83, 24.0),
        (1.00, 10.0),
    ])

    _set_rot(pb, "Thigh.R", rx=th_x, ry=-12.0, rz=-16.0)
    _set_rot(pb, "Shin.R", rx=sh_x)
    _set_rot(pb, "Foot.R", rx=ft_x)
    _set_rot(pb, "Thigh.L", rx=th_x - 4.0, ry=14.0, rz=16.0)
    _set_rot(pb, "Shin.L", rx=sh_x + 4.0)
    _set_rot(pb, "Foot.L", rx=ft_x)

    # Torso anticipation pitch -> upward triumph arch -> landing lean
    spine_x = _eval_piecewise_smooth(u, [
        (0.00, 6.0),
        (0.20, 24.0),   # Coiled forward
        (0.45, -6.0),   # Proud chest lifted in air!
        (0.72, 10.0),
        (0.83, 22.0),   # Impact absorb
        (1.00, 6.0),
    ])
    _set_rot(pb, "Spine", rx=spine_x, ry=8.0)
    _set_rot(pb, "Head", rx=-10.0 - spine_x * 0.5, ry=4.0)

    # Warhammer arm dips low on crouch, rockets TRIUMPHANTLY OVERHEAD-RIGHT at jump apex, dips on landing!
    ua_rx = _eval_piecewise_smooth(u, [
        (0.00, 84.0),
        (0.20, 14.0),
        (0.48, 148.0),  # Triumphant warhammer hoisted sky-high!
        (0.72, 96.0),
        (0.83, 36.0),
        (1.00, 84.0),
    ])
    fa_rx = _eval_piecewise_smooth(u, [
        (0.00, 62.0), (0.20, 54.0), (0.48, 26.0), (0.83, 60.0), (1.00, 62.0),
    ])
    _set_rot(pb, "UpperArm.R", rx=ua_rx, ry=54.0, rz=-20.0)
    _set_rot(pb, "Forearm.R", rx=fa_rx, ry=16.0, rz=12.0)
    _set_rot(pb, "Hand.R", rx=-10.0, ry=16.0, rz=22.0)
    _set_rot(pb, "Pauldron.R", rx=ua_rx * 0.16, rz=18.0)

    # Shield arm pulls in on crouch, braces upright heroically in air
    ua_lx = _eval_piecewise_smooth(u, [
        (0.00, 14.0), (0.20, 4.0), (0.50, 34.0), (0.83, 8.0), (1.00, 14.0),
    ])
    _set_rot(pb, "UpperArm.L", rx=ua_lx, ry=28.0, rz=16.0)
    _set_rot(pb, "Forearm.L", rx=24.0, ry=0.0, rz=-8.0)

    # Flame topknot & beard react dramatically to vertical acceleration!
    top_x = _eval_piecewise_smooth(u, [
        (0.00, -6.0),
        (0.22, 16.0),   # Bobs forward during crouch
        (0.40, -34.0),  # Trails downward during fast ascent!
        (0.65, 22.0),   # Floats UP while falling!
        (0.85, 28.0),   # Whips down-forward on heavy landing!
        (1.00, -6.0),
    ])
    _set_rot(pb, "Topknot", rx=top_x)
    _set_rot(pb, "Beard", rx=10.0 + top_x * 0.35)

    return 0.0, 0.0, clearance


# ---------------------------------------------------------------------------
# 5. ATTACK (战斗 — 40 frames / 1.67s: Shield Bash + Overhead Crushing Hammer Slam!)
# ---------------------------------------------------------------------------
def _pose_attack(pb, _t, u):
    # u in [0, 1]:
    #  0.00       : Ready battle stance
    #  0.10       : Coil left for Shield Bash
    #  0.22       : EXPLOSIVE LEFT SHIELD BASH! (Shield thrusts forward, torso snaps right)
    #  0.34       : Transition into huge Overhead Hammer Windup
    #  0.54       : MAX OVERHEAD WINDUP! (Hammer hoisted way high, torso opened wide & arched!)
    #  0.67       : CRUSHING DOWNWARD WARHAMMER SMASH IMPACT!! (Blistering downward arc + lunge!)
    #  0.76       : Heavy impact hold / recoil vibration
    #  1.00       : Smooth recovery back to ready battle stance
    _apply_combat_ready_pose(pb, breath=0.0)

    # Strictly in-place Attack: punchy torso twist/lean & arm reach with zero horizontal center drift!
    pelvis_y = _eval_piecewise_smooth(u, [
        (0.00, -12.0),
        (0.10, 18.0),
        (0.22, -28.0),  # Twist right throwing left shoulder/shield forward!
        (0.54, -30.0),  # Open hips right for huge hammer windup
        (0.67, 24.0),   # Snap hips left driving hammer down!
        (0.78, 18.0),
        (1.00, -12.0),
    ])
    spine_x = _eval_piecewise_smooth(u, [
        (0.00, 6.0),
        (0.10, 8.0),
        (0.22, 22.0),   # Lean powerfully forward behind shield bash (in-place!)
        (0.54, -16.0),  # Dramatic arched-back overhead windup!
        (0.67, 38.0),   # Crushing downward torso whip!
        (0.76, 32.0),   # Impact follow-through
        (1.00, 6.0),
    ])
    spine_y = _eval_piecewise_smooth(u, [
        (0.00, 8.0),
        (0.10, 22.0),   # Pull left shield back
        (0.22, -36.0),  # Slam left shield forward!
        (0.54, -38.0),  # Twist right opening chest for overhead hammer
        (0.67, 36.0),   # Whip torso left smashing hammer across front!
        (0.78, 26.0),
        (1.00, 8.0),
    ])

    _set_rot(pb, "Pelvis", rx=8.0 + spine_x * 0.22, ry=pelvis_y, rz=0.0)
    _set_rot(pb, "Spine", rx=spine_x, ry=spine_y, rz=0.0)
    _set_rot(pb, "Head", rx=-10.0 - spine_x * 0.45, ry=-spine_y * 0.55)

    # Legs shift into powerful combat lunges!
    th_r = _eval_piecewise_smooth(u, [
        (0.00, 24.0), (0.22, 14.0), (0.54, 18.0), (0.67, 44.0), (0.78, 40.0), (1.00, 24.0),
    ])
    sh_r = _eval_piecewise_smooth(u, [
        (0.00, -34.0), (0.22, -24.0), (0.54, -36.0), (0.67, -58.0), (0.78, -54.0), (1.00, -34.0),
    ])
    th_l = _eval_piecewise_smooth(u, [
        (0.00, 18.0), (0.22, 38.0), (0.54, 34.0), (0.67, -8.0), (0.78, -4.0), (1.00, 18.0),
    ])
    sh_l = _eval_piecewise_smooth(u, [
        (0.00, -28.0), (0.22, -52.0), (0.54, -44.0), (0.67, -22.0), (0.78, -24.0), (1.00, -28.0),
    ])
    _set_rot(pb, "Thigh.R", rx=th_r, ry=-14.0, rz=-16.0)
    _set_rot(pb, "Shin.R", rx=sh_r)
    _set_rot(pb, "Foot.R", rx=max(4.0, -sh_r * 0.3))
    _set_rot(pb, "Thigh.L", rx=th_l, ry=16.0, rz=16.0)
    _set_rot(pb, "Shin.L", rx=sh_l)
    _set_rot(pb, "Foot.L", rx=max(4.0, -sh_l * 0.25))

    # --- LEFT ARM: SHIELD BASH (Hit 1) + COUNTER-BALANCE (Hit 2) ---
    ua_lx = _eval_piecewise_smooth(u, [
        (0.00, 14.0), (0.10, -4.0), (0.22, 62.0), (0.32, 44.0), (0.54, 30.0), (0.67, -16.0), (0.78, -8.0), (1.00, 14.0),
    ])
    fa_lx = _eval_piecewise_smooth(u, [
        (0.00, 24.0), (0.10, 42.0), (0.22, 16.0), (0.54, 30.0), (0.67, 26.0), (1.00, 24.0),
    ])
    _set_rot(pb, "Pauldron.L", rx=ua_lx * 0.2, rz=-8.0)
    _set_rot(pb, "UpperArm.L", rx=ua_lx, ry=32.0, rz=16.0)
    _set_rot(pb, "Forearm.L", rx=fa_lx, ry=0.0, rz=-8.0)

    # --- RIGHT ARM: OVERHEAD WARHAMMER CRUSHING SLAM (Hit 2!) ---
    ua_rx = _eval_piecewise_smooth(u, [
        (0.00, 84.0), (0.22, 42.0), (0.54, 154.0), (0.67, 26.0), (0.72, 34.0), (0.78, 28.0), (1.00, 84.0),
    ])
    ua_rz = _eval_piecewise_smooth(u, [
        (0.00, -20.0), (0.22, -26.0), (0.54, -22.0), (0.67, -8.0), (0.78, -12.0), (1.00, -20.0),
    ])
    ua_ry = _eval_piecewise_smooth(u, [
        (0.00, 58.0), (0.22, 52.0), (0.54, 34.0), (0.67, -4.0), (0.78, 12.0), (1.00, 58.0),
    ])
    fa_rx = _eval_piecewise_smooth(u, [
        (0.00, 62.0), (0.22, 72.0), (0.54, 38.0), (0.67, 18.0), (0.76, 26.0), (1.00, 62.0),
    ])
    hd_rx = _eval_piecewise_smooth(u, [
        (0.00, -10.0), (0.54, 18.0), (0.67, -40.0), (0.76, -26.0), (1.00, -10.0),
    ])
    hd_rz = _eval_piecewise_smooth(u, [
        (0.00, 24.0), (0.54, 16.0), (0.67, 0.0), (0.78, 8.0), (1.00, 24.0),
    ])
    _set_rot(pb, "Pauldron.R", rx=ua_rx * 0.16, rz=18.0)
    _set_rot(pb, "UpperArm.R", rx=ua_rx, ry=ua_ry, rz=ua_rz)
    _set_rot(pb, "Forearm.R", rx=fa_rx, ry=16.0, rz=12.0)
    _set_rot(pb, "Hand.R", rx=hd_rx, ry=14.0, rz=hd_rz)

    # Dynamic flame topknot & beard whip on impact!
    top_x = _eval_piecewise_smooth(u, [
        (0.00, -6.0), (0.22, 18.0), (0.54, -36.0), (0.69, 36.0), (0.80, 16.0), (1.00, -6.0),
    ])
    _set_rot(pb, "Topknot", rx=top_x, rz=spine_y * 0.4)
    _set_rot(pb, "Beard", rx=12.0 + top_x * 0.35)

    return 0.0, 0.0, 0.0


# ---------------------------------------------------------------------------
# MASTER ANIMATION GENERATOR
# ---------------------------------------------------------------------------
def create_all_dwarf_animations(arm_obj, bone_parts, fps=24):
    """Build all 5 Dwarf Warrior Actions and register them as NLA tracks for multi-clip GLB export."""
    scene = bpy.context.scene
    scene.render.fps = fps

    specs = [
        ("Idle", 48, _pose_idle),
        ("Walk", 28, _pose_walk),
        ("Run", 20, _pose_run),
        ("Jump", 36, _pose_jump),
        ("Attack", 40, _pose_attack),
    ]

    actions = {}
    for name, frames, fn in specs:
        actions[name] = _bake_action_to_nla(arm_obj, bone_parts, name, frames, fn)
        print(f"[ANIM] Built '{name}' ({frames} frames / {frames / fps:.2f}s)")

    # Set Idle as default active action inside .blend (for immediate playback when opening Blender!)
    arm_obj.animation_data.action = actions["Idle"]
    scene.frame_start = 1
    scene.frame_end = 48
    scene.frame_set(1)
    return actions
