"""Armature rigging and 5-action strictly in-place animation suite for the Steampunk Boiler Mech:
  1. Idle   (48f / 2.00s) - Heavy pressurized boiler stance, idling fans & pulsing gauge
  2. Walk   (32f / 1.33s) - Grounded 3-ton stomping industrial march
  3. Run    (24f / 1.00s) - Charging forward juggernaut sprint with flight phase
  4. Jump   (40f / 1.67s) - Hydraulic crouch charge, heavy vertical leap & ground-shaking landing
  5. Attack (44f / 1.83s) - 2-hit Right Brass Haymaker Hook + Double-Fist Overhead Ground Slam

All actions are strictly IN-PLACE (zero horizontal Root/Pelvis X/Y drift) so game code controls
character movement speed cleanly.
"""

import math
import bpy
from mathutils import Vector, Matrix, Euler


def _get_fcurves(id_obj):
    """Retrieve FCurves robustly in Blender 5.x (layered Actions) and 4.x."""
    ad = id_obj.animation_data
    if not ad or not ad.action:
        return []
    act = ad.action
    if hasattr(act, "layers") and len(act.layers) > 0:
        fcurves = []
        slot = getattr(ad, "action_slot", None)
        for layer in act.layers:
            for strip in layer.strips:
                if slot is not None:
                    cb = strip.channelbag(slot)
                    if cb:
                        fcurves.extend(cb.fcurves)
                elif hasattr(strip, "channelbags"):
                    for cb in strip.channelbags:
                        fcurves.extend(cb.fcurves)
        return fcurves
    if hasattr(act, "fcurves"):
        return list(act.fcurves)
    return []


def _add_bone(edit_bones, name, head, tail, parent=None, align_z=Vector((0, -1, 0))):
    eb = edit_bones.new(name)
    eb.head = Vector(head)
    eb.tail = Vector(tail)
    if parent is not None:
        eb.parent = parent
        eb.use_connect = False
    eb.align_roll(Vector(align_z))
    return eb


def create_armature_and_parent(bone_parts, meta, mech_col):
    """Create SteampunkMech_Rig armature and bone-parent all rigid mech parts."""
    arm_data = bpy.data.armatures.new("SteampunkMech_Armature")
    arm_data.display_type = "STICK"
    arm_obj = bpy.data.objects.new("SteampunkMech_Rig", arm_data)
    mech_col.objects.link(arm_obj)

    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    ebs = arm_data.edit_bones

    # Upward axial bones: local +Y = +Z, local +Z = -Y (forward), local +X = +X
    # -> rot_x > 0 tilts FORWARD (-Y)!
    root = _add_bone(ebs, "Root", (0, 0, 0.0), (0, 0, 0.35), None, (0, -1, 0))
    pelvis = _add_bone(ebs, "Pelvis", (0, 0, 0.96), (0, 0, 1.18), root, (0, -1, 0))
    spine = _add_bone(ebs, "Spine", (0, 0, 1.18), (0, 0, 2.08), pelvis, (0, -1, 0))
    _add_bone(ebs, "Head", (0, -0.25, 2.16), (0, -0.25, 2.52), spine, (0, -1, 0))

    # Propellers aligned exactly along their shaft axis (local +Y = spin axis!)
    for label in ("L", "R"):
        pos, axis = meta[f"prop_{label}"]
        ref_z = Vector((0, 0, 1)) if abs(axis.z) < 0.9 else Vector((1, 0, 0))
        _add_bone(ebs, f"Propeller.{label}", pos, pos + axis * 0.22, spine, ref_z)

    # Pauldrons (independent bones under Spine for heavy secondary bounce!)
    for side, label in ((1, "L"), (-1, "R")):
        p_bone = _add_bone(
            ebs,
            f"Pauldron.{label}",
            (side * 0.88, 0.0, 2.02),
            (side * 0.88, 0.0, 2.38),
            spine,
            (0, -1, 0),
        )
        if label == "R" and "gauge_needle" in meta:
            g_pos, g_axis = meta["gauge_needle"]
            _add_bone(ebs, "GaugeNeedle", g_pos, g_pos + g_axis * 0.10, p_bone, (0, 0, 1))

    # Downward limb bones: local +Y = -Z, local +Z = -Y (forward), local +X = -X
    # -> rot_x > 0 swings FORWARD (-Y), rot_x < 0 swings BACKWARD (+Y)!
    # -> rot_z > 0 abducts Right (-X) outward; rot_z < 0 abducts Left (+X) outward!
    #    WAIT: verify cross product X=(-1,0,0), Y=(0,0,-1), Z=(0,-1,0):
    #    rot_z(+a) on (0,1,0) -> (-sin(a), cos(a), 0) -> world (+sin(a), 0, -cos(a)):
    #    so +rot_z moves limb toward +X (Left OUTWARD, Right INWARD), -rot_z moves toward -X (Right OUTWARD, Left INWARD)!
    for side, label in ((1, "L"), (-1, "R")):
        ua = _add_bone(
            ebs,
            f"UpperArm.{label}",
            (side * 0.95, 0.0, 1.98),
            (side * 1.08, 0.02, 1.44),
            spine,
            (0, -1, 0),
        )
        fa = _add_bone(
            ebs,
            f"Forearm.{label}",
            (side * 1.08, 0.02, 1.44),
            (side * 1.10, -0.04, 0.84),
            ua,
            (0, -1, 0),
        )
        _add_bone(
            ebs,
            f"Hand.{label}",
            (side * 1.10, -0.04, 0.84),
            (side * 1.10, -0.04, 0.54),
            fa,
            (0, -1, 0),
        )

        # Legs
        th = _add_bone(
            ebs,
            f"Thigh.{label}",
            (side * 0.46, 0.0, 0.94),
            (side * 0.47, -0.02, 0.60),
            pelvis,
            (0, -1, 0),
        )
        sh = _add_bone(
            ebs,
            f"Shin.{label}",
            (side * 0.47, -0.02, 0.60),
            (side * 0.47, 0.01, 0.20),
            th,
            (0, -1, 0),
        )
        _add_bone(
            ebs,
            f"Foot.{label}",
            (side * 0.47, 0.01, 0.20),
            (side * 0.47, -0.32, 0.20),
            sh,
            (0, 0, 1),
        )

    bpy.ops.object.mode_set(mode="OBJECT")
    bpy.context.view_layer.update()

    for pb in arm_obj.pose.bones:
        pb.rotation_mode = "XYZ"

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

    # Parent steam puffs to Spine bone inside .blend
    spine_bone = arm_obj.data.bones["Spine"]
    spine_tail_world = arm_obj.matrix_world @ spine_bone.matrix_local @ Matrix.Translation((0.0, spine_bone.length, 0.0))
    spine_inv = spine_tail_world.inverted()
    for group in meta["steam_objs"].values():
        for puff in group:
            puff.parent = arm_obj
            puff.parent_type = "BONE"
            puff.parent_bone = "Spine"
            puff.matrix_parent_inverse = spine_inv

    return arm_obj


# ---------------------------------------------------------------------------
# CURVE & POSE HELPERS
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


def _eval_smooth(u, keyframes):
    """Smoothstep piecewise interpolation over clamped u in [0, 1]."""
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


def _apply_mech_idle_base(pb, breath=0.0):
    """Heavy battle-ready pressurized boiler stance (wide sturdy stance, fists ready)."""
    _set_rot(pb, "Pelvis", rx=4.0 + breath * 1.0, ry=0.0, rz=0.0)
    _set_rot(pb, "Spine", rx=4.0 + breath * 2.2, ry=0.0, rz=0.0)
    _set_rot(pb, "Head", rx=-4.0 - breath * 1.5, ry=0.0, rz=0.0)

    # Sturdy slightly-bent heavy mech stance
    _set_rot(pb, "Thigh.L", rx=12.0 + breath * 1.2, ry=6.0, rz=5.0)
    _set_rot(pb, "Shin.L", rx=-18.0 - breath * 1.6)
    _set_rot(pb, "Foot.L", rx=6.0 + breath * 0.4)

    _set_rot(pb, "Thigh.R", rx=12.0 + breath * 1.2, ry=-6.0, rz=-5.0)
    _set_rot(pb, "Shin.R", rx=-18.0 - breath * 1.6)
    _set_rot(pb, "Foot.R", rx=6.0 + breath * 0.4)

    # Massive brass arms poised outward with heavy bent elbows
    pb["Pauldron.L"].location = Vector((0.0, 0.015 * breath, 0.0))
    pb["Pauldron.R"].location = Vector((0.0, 0.015 * breath, 0.0))
    _set_rot(pb, "Pauldron.L", rx=2.0 * breath, rz=-2.5 - 2.0 * breath)
    _set_rot(pb, "Pauldron.R", rx=2.0 * breath, rz=2.5 + 2.0 * breath)

    _set_rot(pb, "UpperArm.L", rx=10.0 + breath * 2.0, ry=-6.0, rz=11.0 + breath * 1.5)
    _set_rot(pb, "Forearm.L", rx=34.0 + breath * 3.0)
    _set_rot(pb, "Hand.L", rx=6.0)

    _set_rot(pb, "UpperArm.R", rx=10.0 + breath * 2.0, ry=6.0, rz=-11.0 - breath * 1.5)
    _set_rot(pb, "Forearm.R", rx=34.0 + breath * 3.0)
    _set_rot(pb, "Hand.R", rx=6.0)


def _spin_mech_accessories(pb, u_lin, prop_revs, gauge_deg):
    """Spin twin propellers continuously (linear revs) and oscillate pressure gauge needle."""
    spin = u_lin * prop_revs * 2.0 * math.pi
    pb["Propeller.L"].rotation_euler = Euler((0.0, spin, 0.0), "XYZ")
    pb["Propeller.R"].rotation_euler = Euler((0.0, -spin, 0.0), "XYZ")
    if "GaugeNeedle" in pb:
        pb["GaugeNeedle"].rotation_euler = Euler((0.0, math.radians(gauge_deg), 0.0), "XYZ")


# ---------------------------------------------------------------------------
# 1. IDLE (待机 — 48 frames / 2.00s)
# ---------------------------------------------------------------------------
def _pose_idle(pb, t, u_lin):
    breath = math.sin(t * 2.0 * math.pi)
    _apply_mech_idle_base(pb, breath=breath)
    # Slow watchful head scan + boiler pressure hum
    _set_rot(pb, "Head", rx=-4.0 - breath * 1.5, ry=9.0 * math.sin(t * 2.0 * math.pi))
    gauge_deg = 12.0 * math.sin(t * 4.0 * math.pi) + 4.0 * math.sin(t * 12.0 * math.pi)
    _spin_mech_accessories(pb, u_lin, prop_revs=1.0, gauge_deg=gauge_deg)
    return 0.0


# ---------------------------------------------------------------------------
# 2. WALK (行走 — 32 frames / 1.33s)
# ---------------------------------------------------------------------------
def _walk_leg(phase):
    thigh = _eval_periodic(phase, [
        (0.00, 26.0),   # Heavy heel stomp
        (0.18, 10.0),   # Bearing full 3-ton load
        (0.46, -22.0),  # Rear push-off
        (0.70, -2.0),   # Knee lift pass
        (0.88, 30.0),   # Forward reach
    ])
    shin = _eval_periodic(phase, [
        (0.00, -14.0),
        (0.18, -24.0),
        (0.46, -16.0),
        (0.70, -56.0),
        (0.88, -18.0),
    ])
    foot = _eval_periodic(phase, [
        (0.00, 10.0),
        (0.16, 0.0),
        (0.46, -16.0),
        (0.72, 4.0),
        (0.90, 10.0),
    ])
    return thigh, shin, foot


def _pose_walk(pb, t, u_lin):
    t_half = (t * 2.0) % 1.0
    th_l, sh_l, ft_l = _walk_leg(t)
    th_r, sh_r, ft_r = _walk_leg((t + 0.5) % 1.0)

    _set_rot(pb, "Thigh.L", rx=th_l, rz=4.0)
    _set_rot(pb, "Shin.L", rx=sh_l)
    _set_rot(pb, "Foot.L", rx=ft_l)

    _set_rot(pb, "Thigh.R", rx=th_r, rz=-4.0)
    _set_rot(pb, "Shin.R", rx=sh_r)
    _set_rot(pb, "Foot.R", rx=ft_r)

    _set_rot(pb, "Pelvis",
             rx=6.0 + 2.2 * math.sin(t_half * 2.0 * math.pi),
             ry=7.0 * math.cos(t * 2.0 * math.pi),
             rz=5.5 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Spine",
             rx=5.5 + 2.4 * math.sin((t_half - 0.14) * 2.0 * math.pi),
             ry=-11.5 * math.cos(t * 2.0 * math.pi),
             rz=-4.0 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Head",
             rx=-6.0 - 1.5 * math.sin((t_half - 0.2) * 2.0 * math.pi),
             ry=4.5 * math.cos(t * 2.0 * math.pi))

    # Heavy contra-lateral swinging arms
    arm_l = -24.0 * math.cos(t * 2.0 * math.pi)
    arm_r = 24.0 * math.cos(t * 2.0 * math.pi)
    _set_rot(pb, "UpperArm.L", rx=arm_l, ry=-5.0, rz=12.0)
    _set_rot(pb, "Forearm.L", rx=38.0 + arm_l * 0.45)
    _set_rot(pb, "Hand.L", rx=4.0)

    _set_rot(pb, "UpperArm.R", rx=arm_r, ry=5.0, rz=-12.0)
    _set_rot(pb, "Forearm.R", rx=38.0 + arm_r * 0.45)
    _set_rot(pb, "Hand.R", rx=4.0)

    # Heavy pauldron lag bounce on every stomp
    p_b = 0.020 * math.sin((t_half - 0.18) * 2.0 * math.pi)
    pb["Pauldron.L"].location = Vector((0.0, p_b, 0.0))
    pb["Pauldron.R"].location = Vector((0.0, p_b, 0.0))
    _set_rot(pb, "Pauldron.L", rx=arm_l * 0.15, rz=-3.5 - 2.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))
    _set_rot(pb, "Pauldron.R", rx=arm_r * 0.15, rz=3.5 + 2.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))

    gauge_deg = 16.0 * math.sin(t_half * 2.0 * math.pi + 0.3) + 6.0 * math.sin(t * 10.0 * math.pi)
    _spin_mech_accessories(pb, u_lin, prop_revs=2.0, gauge_deg=gauge_deg)
    return 0.0  # Walk stays firmly grounded at Z = 0


# ---------------------------------------------------------------------------
# 3. RUN (奔跑 — 24 frames / 1.00s)
# ---------------------------------------------------------------------------
def _run_leg(phase):
    thigh = _eval_periodic(phase, [
        (0.00, 36.0),
        (0.12, 16.0),
        (0.26, -12.0),
        (0.40, -34.0),
        (0.56, -16.0),
        (0.75, 38.0),
        (0.88, 45.0),
    ])
    shin = _eval_periodic(phase, [
        (0.00, -18.0),
        (0.12, -34.0),
        (0.26, -24.0),
        (0.40, -16.0),
        (0.56, -78.0),
        (0.75, -62.0),
        (0.88, -28.0),
    ])
    foot = _eval_periodic(phase, [
        (0.00, 12.0),
        (0.10, -2.0),
        (0.26, 8.0),
        (0.40, -26.0),
        (0.56, -14.0),
        (0.75, 6.0),
        (0.90, 15.0),
    ])
    return thigh, shin, foot


def _run_arm(phase):
    ux = _eval_periodic(phase, [
        (0.00, 42.0),
        (0.18, 22.0),
        (0.38, -26.0),
        (0.52, -40.0),
        (0.74, -8.0),
        (0.88, 30.0),
    ])
    fx = _eval_periodic(phase, [
        (0.00, 82.0),
        (0.20, 68.0),
        (0.42, 46.0),
        (0.55, 42.0),
        (0.76, 66.0),
        (0.90, 80.0),
    ])
    hx = _eval_periodic(phase, [(0.00, 10.0), (0.25, 4.0), (0.52, -8.0), (0.78, 4.0)])
    uz = 13.5 + 4.0 * math.cos(phase * 2.0 * math.pi)
    return ux, uz, fx, hx


def _pose_run(pb, t, u_lin):
    t_half = (t * 2.0) % 1.0
    th_l, sh_l, ft_l = _run_leg(t)
    th_r, sh_r, ft_r = _run_leg((t + 0.5) % 1.0)

    _set_rot(pb, "Thigh.L", rx=th_l, rz=4.0)
    _set_rot(pb, "Shin.L", rx=sh_l)
    _set_rot(pb, "Foot.L", rx=ft_l)

    _set_rot(pb, "Thigh.R", rx=th_r, rz=-4.0)
    _set_rot(pb, "Shin.R", rx=sh_r)
    _set_rot(pb, "Foot.R", rx=ft_r)

    _set_rot(pb, "Pelvis",
             rx=10.0 + 3.0 * math.sin(t_half * 2.0 * math.pi - 0.5),
             ry=8.5 * math.cos(t * 2.0 * math.pi),
             rz=4.5 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Spine",
             rx=10.5 + 3.2 * math.sin((t_half - 0.14) * 2.0 * math.pi),
             ry=-15.5 * math.cos(t * 2.0 * math.pi),
             rz=-3.8 * math.sin(t * 2.0 * math.pi))
    _set_rot(pb, "Head",
             rx=-11.5 - 2.0 * math.sin((t_half - 0.22) * 2.0 * math.pi),
             ry=6.0 * math.cos(t * 2.0 * math.pi))

    ua_lx, ua_lz, fa_lx, hd_lx = _run_arm((t + 0.5) % 1.0)
    ua_rx, ua_rz, fa_rx, hd_rx = _run_arm(t)
    _set_rot(pb, "UpperArm.L", rx=ua_lx, ry=-6.0, rz=ua_lz)
    _set_rot(pb, "Forearm.L", rx=fa_lx)
    _set_rot(pb, "Hand.L", rx=hd_lx)
    _set_rot(pb, "UpperArm.R", rx=ua_rx, ry=6.0, rz=-ua_rz)
    _set_rot(pb, "Forearm.R", rx=fa_rx)
    _set_rot(pb, "Hand.R", rx=hd_rx)

    p_b = 0.028 * math.sin((t_half - 0.18) * 2.0 * math.pi)
    pb["Pauldron.L"].location = Vector((0.0, p_b, 0.0))
    pb["Pauldron.R"].location = Vector((0.0, p_b, 0.0))
    _set_rot(pb, "Pauldron.L", rx=ua_lx * 0.16, rz=-4.0 - 3.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))
    _set_rot(pb, "Pauldron.R", rx=ua_rx * 0.16, rz=4.0 + 3.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))

    gauge_deg = 22.0 * math.sin(t_half * 2.0 * math.pi + 0.4) + 9.0 * math.sin(t * 12.0 * math.pi)
    _spin_mech_accessories(pb, u_lin, prop_revs=2.0, gauge_deg=gauge_deg)

    clearance = _eval_periodic(t_half, [
        (0.00, 0.000),
        (0.16, 0.000),
        (0.40, 0.000),
        (0.56, 0.035),
        (0.72, 0.082),
        (0.86, 0.045),
    ])
    return clearance


# ---------------------------------------------------------------------------
# 4. JUMP (跳跃 — 40 frames / 1.67s)
# ---------------------------------------------------------------------------
def _pose_jump(pb, _t, u):
    _apply_mech_idle_base(pb, breath=0.0)

    clearance = _eval_smooth(u, [
        (0.00, 0.00),
        (0.24, 0.00),   # Deep hydraulic crouch charge
        (0.36, 0.36),   # Boiler thruster launch!
        (0.52, 0.78),   # Peak airborne height!
        (0.68, 0.28),   # Heavy descent
        (0.77, 0.00),   # Thunderous touchdown!
        (1.00, 0.00),
    ])

    th_x = _eval_smooth(u, [
        (0.00, 12.0), (0.20, 48.0), (0.34, -8.0), (0.52, 42.0), (0.72, 14.0), (0.82, 46.0), (1.00, 12.0),
    ])
    sh_x = _eval_smooth(u, [
        (0.00, -18.0), (0.20, -78.0), (0.34, -10.0), (0.52, -76.0), (0.72, -18.0), (0.82, -76.0), (1.00, -18.0),
    ])
    ft_x = _eval_smooth(u, [
        (0.00, 6.0), (0.20, 26.0), (0.34, -26.0), (0.52, -16.0), (0.72, 10.0), (0.82, 24.0), (1.00, 6.0),
    ])

    _set_rot(pb, "Thigh.L", rx=th_x, ry=6.0, rz=6.0)
    _set_rot(pb, "Shin.L", rx=sh_x)
    _set_rot(pb, "Foot.L", rx=ft_x)
    _set_rot(pb, "Thigh.R", rx=th_x, ry=-6.0, rz=-6.0)
    _set_rot(pb, "Shin.R", rx=sh_x)
    _set_rot(pb, "Foot.R", rx=ft_x)

    spine_x = _eval_smooth(u, [
        (0.00, 4.0), (0.20, 20.0), (0.46, -6.0), (0.72, 8.0), (0.82, 20.0), (1.00, 4.0),
    ])
    _set_rot(pb, "Spine", rx=spine_x)
    _set_rot(pb, "Head", rx=-4.0 - spine_x * 0.45)

    # Massive brass arms pull back on crouch, thrust UP-OUTWARD at launch, absorb landing!
    arm_x = _eval_smooth(u, [
        (0.00, 10.0), (0.20, -34.0), (0.48, 96.0), (0.72, 34.0), (0.82, -18.0), (1.00, 10.0),
    ])
    arm_z = _eval_smooth(u, [
        (0.00, 11.0), (0.20, 18.0), (0.48, 28.0), (0.82, 22.0), (1.00, 11.0),
    ])
    fa_x = _eval_smooth(u, [
        (0.00, 34.0), (0.20, 56.0), (0.48, 48.0), (0.82, 62.0), (1.00, 34.0),
    ])
    _set_rot(pb, "UpperArm.L", rx=arm_x, ry=-6.0, rz=arm_z)
    _set_rot(pb, "Forearm.L", rx=fa_x)
    _set_rot(pb, "UpperArm.R", rx=arm_x, ry=6.0, rz=-arm_z)
    _set_rot(pb, "Forearm.R", rx=fa_x)

    p_b = _eval_smooth(u, [(0.00, 0.0), (0.22, -0.03), (0.46, 0.045), (0.84, -0.045), (1.00, 0.0)])
    pb["Pauldron.L"].location = Vector((0.0, p_b, 0.0))
    pb["Pauldron.R"].location = Vector((0.0, p_b, 0.0))
    _set_rot(pb, "Pauldron.L", rx=arm_x * 0.14, rz=-4.0 - p_b * 120.0)
    _set_rot(pb, "Pauldron.R", rx=arm_x * 0.14, rz=4.0 + p_b * 120.0)

    # High pressure surge during jump launch & landing!
    gauge_deg = _eval_smooth(u, [(0.00, 0.0), (0.24, 32.0), (0.45, 42.0), (0.82, 36.0), (1.00, 0.0)])
    _spin_mech_accessories(pb, u, prop_revs=4.0, gauge_deg=gauge_deg)
    return clearance


# ---------------------------------------------------------------------------
# 5. ATTACK (战斗 — 44 frames / 1.83s: Right Brass Haymaker + Double-Fist Ground Slam!)
# ---------------------------------------------------------------------------
def _pose_attack(pb, _t, u):
    # Strictly IN-PLACE heavy juggernaut 2-hit combat combo!
    #  0.00      : Battle-ready idle
    #  0.14      : Coil torso right, pull massive right fist way back!
    #  0.27      : EXPLOSIVE RIGHT BRASS HAYMAKER HOOK!
    #  0.38      : Follow-through -> hoist BOTH colossal fists overhead!
    #  0.56      : MAX OVERHEAD WINDUP (both arms raised sky-high, boiler arched back!)
    #  0.68      : DOUBLE-FIST BOILER QUAKE GROUND SLAM!! (Deep knee stomp + fists crashing down!)
    #  0.78      : Heavy impact tremble & hold
    #  1.00      : Smooth recovery back to idle stance
    _apply_mech_idle_base(pb, breath=0.0)

    pelvis_y = _eval_smooth(u, [
        (0.00, 0.0), (0.14, -22.0), (0.27, 24.0), (0.42, 6.0), (0.56, 0.0), (0.68, 0.0), (1.00, 0.0),
    ])
    spine_x = _eval_smooth(u, [
        (0.00, 4.0), (0.14, 6.0), (0.27, 16.0), (0.56, -16.0), (0.68, 36.0), (0.78, 32.0), (1.00, 4.0),
    ])
    spine_y = _eval_smooth(u, [
        (0.00, 0.0), (0.14, -30.0), (0.27, 34.0), (0.42, 8.0), (0.56, 0.0), (0.68, 0.0), (1.00, 0.0),
    ])
    _set_rot(pb, "Pelvis", rx=4.0 + spine_x * 0.2, ry=pelvis_y)
    _set_rot(pb, "Spine", rx=spine_x, ry=spine_y)
    _set_rot(pb, "Head", rx=-4.0 - spine_x * 0.45, ry=-spine_y * 0.55)

    # Heavy knee brace & impact stomp squash (in-place!)
    th_x = _eval_smooth(u, [
        (0.00, 12.0), (0.14, 22.0), (0.27, 26.0), (0.56, 14.0), (0.68, 46.0), (0.78, 42.0), (1.00, 12.0),
    ])
    sh_x = _eval_smooth(u, [
        (0.00, -18.0), (0.14, -34.0), (0.27, -38.0), (0.56, -22.0), (0.68, -74.0), (0.78, -68.0), (1.00, -18.0),
    ])
    ft_x = _eval_smooth(u, [
        (0.00, 6.0), (0.27, 12.0), (0.56, 8.0), (0.68, 26.0), (0.78, 24.0), (1.00, 6.0),
    ])
    _set_rot(pb, "Thigh.L", rx=th_x, ry=8.0, rz=7.0)
    _set_rot(pb, "Shin.L", rx=sh_x)
    _set_rot(pb, "Foot.L", rx=ft_x)
    _set_rot(pb, "Thigh.R", rx=th_x, ry=-8.0, rz=-7.0)
    _set_rot(pb, "Shin.R", rx=sh_x)
    _set_rot(pb, "Foot.R", rx=ft_x)

    # --- RIGHT ARM: Haymaker Hook (Hit 1) + Overhead Double Slam (Hit 2) ---
    ua_rx = _eval_smooth(u, [
        (0.00, 10.0), (0.14, -38.0), (0.27, 94.0), (0.38, 80.0), (0.56, 148.0), (0.68, 36.0), (0.78, 40.0), (1.00, 10.0),
    ])
    ua_rz = _eval_smooth(u, [
        (0.00, -11.0), (0.14, -34.0), (0.27, -14.0), (0.56, -24.0), (0.68, -14.0), (1.00, -11.0),
    ])
    fa_rx = _eval_smooth(u, [
        (0.00, 34.0), (0.14, 62.0), (0.27, 46.0), (0.56, 36.0), (0.68, 22.0), (0.78, 26.0), (1.00, 34.0),
    ])
    _set_rot(pb, "UpperArm.R", rx=ua_rx, ry=6.0, rz=ua_rz)
    _set_rot(pb, "Forearm.R", rx=fa_rx)
    _set_rot(pb, "Hand.R", rx=8.0)

    # --- LEFT ARM: Guard Counter-Balance (Hit 1) + Overhead Double Slam (Hit 2) ---
    ua_lx = _eval_smooth(u, [
        (0.00, 10.0), (0.14, 34.0), (0.27, -22.0), (0.42, 42.0), (0.56, 148.0), (0.68, 36.0), (0.78, 40.0), (1.00, 10.0),
    ])
    ua_lz = _eval_smooth(u, [
        (0.00, 11.0), (0.14, 16.0), (0.27, 22.0), (0.56, 24.0), (0.68, 14.0), (1.00, 11.0),
    ])
    fa_lx = _eval_smooth(u, [
        (0.00, 34.0), (0.14, 66.0), (0.27, 52.0), (0.56, 36.0), (0.68, 22.0), (0.78, 26.0), (1.00, 34.0),
    ])
    _set_rot(pb, "UpperArm.L", rx=ua_lx, ry=-6.0, rz=ua_lz)
    _set_rot(pb, "Forearm.L", rx=fa_lx)
    _set_rot(pb, "Hand.L", rx=8.0)

    # Heavy pauldron surge & overdrive pressure gauge!
    p_b = _eval_smooth(u, [(0.00, 0.0), (0.27, 0.025), (0.56, 0.045), (0.69, -0.04), (1.00, 0.0)])
    pb["Pauldron.L"].location = Vector((0.0, p_b, 0.0))
    pb["Pauldron.R"].location = Vector((0.0, p_b, 0.0))
    _set_rot(pb, "Pauldron.L", rx=ua_lx * 0.14, rz=-4.0 - p_b * 100.0)
    _set_rot(pb, "Pauldron.R", rx=ua_rx * 0.14, rz=4.0 + p_b * 100.0)

    gauge_deg = _eval_smooth(u, [(0.00, 0.0), (0.27, 36.0), (0.56, 48.0), (0.68, 55.0), (1.00, 0.0)]) + 6.0 * math.sin(u * 18.0 * math.pi)
    _spin_mech_accessories(pb, u, prop_revs=4.0, gauge_deg=gauge_deg)
    return 0.0


# ---------------------------------------------------------------------------
# MASTER 5-ACTION BAKER + STEAM FX + FLOOR
# ---------------------------------------------------------------------------
def _bake_mech_action(arm_obj, bone_parts, name, num_frames, pose_fn):
    """Bake one strictly in-place mech Action (frames 1..num_frames+1) and push onto NLA track."""
    pb = arm_obj.pose.bones
    foot_l = bone_parts["Foot.L"][0]
    foot_r = bone_parts["Foot.R"][0]

    act = bpy.data.actions.new(name=name)
    if arm_obj.animation_data is None:
        arm_obj.animation_data_create()
    arm_obj.animation_data.action = act

    for frame in range(1, num_frames + 2):
        u_lin = (frame - 1) / float(num_frames)
        t_loop = 0.0 if frame == num_frames + 1 else u_lin
        _reset_pose(pb)
        target_clearance = pose_fn(pb, t_loop, u_lin)

        # Strictly lock horizontal offset (X=0, Z_local=0) -> ZERO horizontal center drift!
        pb["Pelvis"].location = Vector((0.0, 0.0, 0.0))
        depsgraph = bpy.context.evaluated_depsgraph_get()
        depsgraph.update()
        min_z = min(_lowest_world_z(foot_l, depsgraph), _lowest_world_z(foot_r, depsgraph))
        pelvis_dz = target_clearance - min_z
        pb["Pelvis"].location = Vector((0.0, pelvis_dz, 0.0))

        for bname in pb.keys():
            if bname == "Root":
                continue
            b = pb[bname]
            b.keyframe_insert(data_path="rotation_euler", frame=frame)
            if bname in ("Pelvis", "Pauldron.L", "Pauldron.R"):
                b.keyframe_insert(data_path="location", frame=frame)

    for fc in _get_fcurves(arm_obj):
        is_prop = "Propeller" in fc.data_path
        for kp in fc.keyframe_points:
            kp.interpolation = "LINEAR" if is_prop else "BEZIER"
            if not is_prop:
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"

    trk = arm_obj.animation_data.nla_tracks.new()
    trk.name = name
    strip = trk.strips.new(name, 1, act)
    strip.action_frame_start = 1
    strip.action_frame_end = num_frames + 1
    if hasattr(strip, "action_slot") and arm_obj.animation_data.action_slot is not None:
        strip.action_slot = arm_obj.animation_data.action_slot
    trk.mute = True
    return act


def create_all_mech_animations(arm_obj, bone_parts, meta, mats, fps=24):
    """Build all 5 strictly in-place Steampunk Mech Actions (Idle, Walk, Run, Jump, Attack)."""
    scene = bpy.context.scene
    scene.render.fps = fps

    specs = [
        ("Idle", 48, _pose_idle),
        ("Walk", 32, _pose_walk),
        ("Run", 24, _pose_run),
        ("Jump", 40, _pose_jump),
        ("Attack", 44, _pose_attack),
    ]

    actions = {}
    for name, frames, fn in specs:
        actions[name] = _bake_mech_action(arm_obj, bone_parts, name, frames, fn)
        print(f"[ANIM] Mech built '{name}' ({frames} frames / {frames / fps:.2f}s)")

    # Keep animated billowing steam puffs in .blend (24-frame cyclic stream)
    cycle_frames = 24
    steam_objs = meta["steam_objs"]
    for side, key in ((1, "L"), (-1, "R")):
        puffs = steam_objs[key]
        n_p = len(puffs)
        base_pos = Vector((side * 0.48, 0.34, 3.22))
        for idx, puff in enumerate(puffs):
            offset = idx / float(n_p)
            for frame in range(1, cycle_frames + 2):
                u = (((frame - 1) / float(cycle_frames)) + offset) % 1.0
                dx = side * (0.04 + 0.14 * u + 0.04 * math.sin(u * 4.0 * math.pi + idx))
                dy = 0.04 + 0.88 * (u ** 1.15)
                dz = 0.02 + 0.82 * (u ** 0.85)
                puff.location = base_pos + Vector((dx, dy, dz))
                if u < 0.12:
                    sc = 0.35 + 0.65 * (u / 0.12)
                elif u < 0.72:
                    sc = 1.0 + 0.78 * ((u - 0.12) / 0.60)
                else:
                    fade = max(0.0, (1.0 - u) / 0.28)
                    sc = 1.78 * (fade ** 1.35)
                puff.scale = Vector((sc, sc * 1.1, sc * 0.92))
                puff.rotation_euler = Euler((u * 1.2, side * u * 1.8, u * 2.2), "XYZ")
                puff.keyframe_insert(data_path="location", frame=frame)
                puff.keyframe_insert(data_path="scale", frame=frame)
                puff.keyframe_insert(data_path="rotation_euler", frame=frame)
            for fc in _get_fcurves(puff):
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"

    w_puffs = steam_objs["whistle"]
    w_base = Vector((0.28, -0.22, 2.55))
    for idx, puff in enumerate(w_puffs):
        offset = idx / float(len(w_puffs))
        for frame in range(1, cycle_frames + 2):
            u = (((frame - 1) / float(cycle_frames)) + offset) % 1.0
            puff.location = w_base + Vector((0.24 * u + 0.04 * math.sin(u * 4.0 * math.pi), 0.36 * u, 0.48 * u))
            sc = math.sin(u * math.pi) * 1.15
            puff.scale = Vector((sc * 0.85, sc * 1.25, sc * 0.9))
            puff.keyframe_insert(data_path="location", frame=frame)
            puff.keyframe_insert(data_path="scale", frame=frame)
        for fc in _get_fcurves(puff):
            for kp in fc.keyframe_points:
                kp.interpolation = "LINEAR"

    # Set Idle as default active action in .blend
    arm_obj.animation_data.action = actions["Idle"]
    if hasattr(actions["Idle"], "slots") and len(actions["Idle"].slots) > 0:
        arm_obj.animation_data.action_slot = actions["Idle"].slots[0]
    scene.frame_start = 1
    scene.frame_end = 48
    scene.frame_set(1)
    return actions
