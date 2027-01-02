"""Armature rigging and heavy steampunk running cycle animation."""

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

        # Legs (matches updated stance X = ±0.46/0.47)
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
        # Foot points FORWARD (-Y), align_z = +Z -> rot_x > 0 pitches toe UP!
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

    # Set Euler XYZ rotation mode on all pose bones for clean intuitive animation
    for pb in arm_obj.pose.bones:
        pb.rotation_mode = "XYZ"

    # Bone-parent every rigid mesh part while preserving its exact rest-pose world transform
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

    # Parent steam puffs directly to Spine bone so they ride with the smokestacks' lean!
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
# SMOOTH PERIODIC INTERPOLATION HELPER FOR HEAVY RUN KINEMATICS
# ---------------------------------------------------------------------------
def _eval_periodic_curve(phase, keyframes):
    """Evaluate a C1 smooth periodic Catmull-Rom curve over phase in [0, 1).

    keyframes: sorted list of (t, value) pairs with t in [0, 1).
    """
    p = phase % 1.0
    n = len(keyframes)
    # Find segment i such that t_i <= p < t_{i+1}
    idx = n - 1
    for i in range(n):
        if keyframes[i][0] <= p:
            idx = i
        else:
            break

    def get_kv(k):
        wrap = k // n
        t, v = keyframes[k % n]
        return t + wrap, v

    t0, v0 = get_kv(idx - 1)
    t1, v1 = get_kv(idx)
    t2, v2 = get_kv(idx + 1)
    t3, v3 = get_kv(idx + 2)

    dt = max(t2 - t1, 1e-6)
    u = (p - t1) / dt
    # Finite-difference tangents scaled to segment length dt
    m1 = ((v2 - v0) / max(t2 - t0, 1e-6)) * dt
    m2 = ((v3 - v1) / max(t3 - t1, 1e-6)) * dt

    u2 = u * u
    u3 = u2 * u
    h00 = 2 * u3 - 3 * u2 + 1
    h10 = u3 - 2 * u2 + u
    h01 = -2 * u3 + 3 * u2
    h11 = u3 - u2
    return h00 * v1 + h10 * m1 + h01 * v2 + h11 * m2


def _leg_angles_at_phase(phase):
    """Return (thigh_x_deg, shin_x_deg, foot_x_deg) for a heavy charging mech run.

    Phase legend for ONE leg (the opposite leg is offset by +0.5):
      0.00 : Contact / Heel Strike (leg forward, absorbing impact)
      0.12 : Heavy Stance Down / Squash (foot flat, bearing 3-ton weight)
      0.28 : Mid-Stance -> Drive Push-Off (thigh swings back strongly, toe pushes)
      0.40 : Toe-Off / Flight launch (max backward extension!)
      0.56 : Early Recovery / High Heel Tuck (knee snaps sharply back!)
      0.76 : High Knee Drive (thigh lifts powerfully forward, knee still bent)
      0.90 : Reach / Pre-Impact (shin unfolds forward preparing for stomp)
    """
    thigh_keys = [
        (0.00, 36.0),   # Forward reach at heel strike
        (0.12, 16.0),   # Weight absorption mid-forward
        (0.26, -12.0),  # Driving straight underneath/behind
        (0.40, -34.0),  # Powerful rear push-off extension!
        (0.56, -16.0),  # Rebounding forward off push-off
        (0.75, 38.0),   # High knee drive!
        (0.88, 45.0),   # Peak forward swing before impact
    ]
    # Remember: shin_x < 0 bends the knee BACKWARD!
    shin_keys = [
        (0.00, -18.0),  # Slightly bent on impact (absorbs shock)
        (0.12, -34.0),  # Heavy squat absorption under load
        (0.26, -24.0),  # Extending into powerful push
        (0.40, -16.0),  # Strong straight-ish push-off
        (0.56, -78.0),  # Deep rear heel kick / recovery fold!
        (0.75, -62.0),  # Carrying folded foot high forward
        (0.88, -28.0),  # Unfolding leg forward for next stomp
    ]
    # Remember: foot_x > 0 pitches toe UP, foot_x < 0 pitches toe DOWN!
    foot_keys = [
        (0.00, 12.0),   # Heel strike (toe slightly raised)
        (0.10, -2.0),   # Flat planted stomp
        (0.26, 8.0),    # Ankle dorsiflexion as shin rolls forward over planted foot
        (0.40, -26.0),  # Strong toe push-off!
        (0.56, -14.0),  # Relaxed toe trail in air
        (0.75, 6.0),    # Clearing ground on forward drive
        (0.90, 15.0),   # Cocked heel ready to slam down
    ]
    return (
        _eval_periodic_curve(phase, thigh_keys),
        _eval_periodic_curve(phase, shin_keys),
        _eval_periodic_curve(phase, foot_keys),
    )


def _arm_angles_at_phase(phase):
    """Return (upper_x_deg, upper_z_deg, forearm_x_deg, hand_x_deg) for arm pumping.

    Pass `phase + 0.5` relative to same-side leg so arms pump in contra-lateral opposition!
    """
    upper_x_keys = [
        (0.00, 42.0),   # Strong forward charging punch!
        (0.18, 22.0),
        (0.38, -26.0),
        (0.52, -40.0),  # Heavy rear backswing!
        (0.74, -8.0),
        (0.88, 30.0),
    ]
    # Forearm bends FORWARD when rot_x > 0
    forearm_x_keys = [
        (0.00, 82.0),   # Tight fist pump forward!
        (0.20, 68.0),
        (0.42, 46.0),
        (0.55, 42.0),   # Opens slightly on backswing for momentum
        (0.76, 66.0),
        (0.90, 80.0),
    ]
    hand_x_keys = [
        (0.00, 10.0),
        (0.25, 4.0),
        (0.52, -8.0),
        (0.78, 4.0),
    ]
    # Clear outward shoulder abduction so giant brass gauntlets punch alongside the barrel chest cleanly!
    upper_z = 13.5 + 4.0 * math.cos(phase * 2.0 * math.pi)
    return (
        _eval_periodic_curve(phase, upper_x_keys),
        upper_z,
        _eval_periodic_curve(phase, forearm_x_keys),
        _eval_periodic_curve(phase, hand_x_keys),
    )


def _lowest_world_z(obj, depsgraph):
    """Compute minimum world-space Z of an evaluated mesh object."""
    eval_obj = obj.evaluated_get(depsgraph)
    mesh = eval_obj.to_mesh()
    mw = eval_obj.matrix_world
    min_z = min((mw @ v.co).z for v in mesh.vertices)
    eval_obj.to_mesh_clear()
    return min_z


def create_run_animation(arm_obj, bone_parts, meta, mats, cycle_frames=24, fps=24):
    """Create a 24-frame (1.0s) seamless looping heavy Steampunk Mech run cycle."""
    scene = bpy.context.scene
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = cycle_frames

    # Create explicit Action for the armature
    action = bpy.data.actions.new(name="RunCycle")
    if arm_obj.animation_data is None:
        arm_obj.animation_data_create()
    arm_obj.animation_data.action = action

    pb = arm_obj.pose.bones
    foot_l = bone_parts["Foot.L"][0]
    foot_r = bone_parts["Foot.R"][0]

    # Target minimum-foot ground clearance per phase of one half-stride (p2 in [0, 1)):
    # 0.00..0.52 -> Stance/contact/push-off: foot firmly planted on ground (0.00 m)!
    # 0.62..0.88 -> Brief heavy flight / airborne stride transition (~0.085 m)!
    clearance_keys = [
        (0.00, 0.000),  # Heel strike
        (0.16, 0.000),  # Full weight stomp
        (0.40, 0.000),  # Heavy push-off toe on ground
        (0.56, 0.035),  # Lifting off
        (0.72, 0.082),  # Airborne flight apex!
        (0.86, 0.045),  # Descending into next stomp
    ]

    # Pass 1: Pose all rotations and calibrate Pelvis vertical offset per frame
    # so the lowest foot cleanly kisses Z=0 during stance and lifts during flight!
    for frame in range(1, cycle_frames + 2):  # 1 .. 25 (25 wraps cleanly to 1)
        t = ((frame - 1) % cycle_frames) / float(cycle_frames)
        t_half = (t * 2.0) % 1.0  # Double-frequency (once per footstep!)

        # --- Legs ---
        th_l, sh_l, ft_l = _leg_angles_at_phase(t)
        th_r, sh_r, ft_r = _leg_angles_at_phase((t + 0.5) % 1.0)

        # Slight outward leg splay (±4°) for bulky juggernaut clearance
        pb["Thigh.L"].rotation_euler = Euler((math.radians(th_l), 0.0, math.radians(-4.0)), "XYZ")
        pb["Shin.L"].rotation_euler = Euler((math.radians(sh_l), 0.0, 0.0), "XYZ")
        pb["Foot.L"].rotation_euler = Euler((math.radians(ft_l), 0.0, 0.0), "XYZ")

        pb["Thigh.R"].rotation_euler = Euler((math.radians(th_r), 0.0, math.radians(4.0)), "XYZ")
        pb["Shin.R"].rotation_euler = Euler((math.radians(sh_r), 0.0, 0.0), "XYZ")
        pb["Foot.R"].rotation_euler = Euler((math.radians(ft_r), 0.0, 0.0), "XYZ")

        # --- Pelvis Orientation (forward tilt + stride yaw + weight shift roll) ---
        pelvis_pitch = 10.0 + 3.0 * math.sin(t_half * 2.0 * math.pi - 0.5)
        pelvis_yaw = 8.5 * math.cos(t * 2.0 * math.pi)
        pelvis_roll = 4.5 * math.sin(t * 2.0 * math.pi)
        # Lateral weight sway (X in local Pelvis = world +X)
        pelvis_sway_x = -0.045 * math.sin(t * 2.0 * math.pi)
        pb["Pelvis"].rotation_euler = Euler(
            (math.radians(pelvis_pitch), math.radians(pelvis_yaw), math.radians(pelvis_roll)),
            "XYZ",
        )
        pb["Pelvis"].location = Vector((pelvis_sway_x, 0.0, 0.0))

        # --- Spine / Barrel Torso (aggressive forward lean + counter-twist + heavy impact nod) ---
        spine_pitch = 10.5 + 3.2 * math.sin((t_half - 0.14) * 2.0 * math.pi)
        spine_yaw = -15.5 * math.cos(t * 2.0 * math.pi)
        spine_roll = -3.8 * math.sin(t * 2.0 * math.pi)
        pb["Spine"].rotation_euler = Euler(
            (math.radians(spine_pitch), math.radians(spine_yaw), math.radians(spine_roll)),
            "XYZ",
        )

        # --- Head (stabilizes gaze forward despite torso lean/twist!) ---
        head_pitch = -11.5 - 2.0 * math.sin((t_half - 0.22) * 2.0 * math.pi)
        head_yaw = 6.0 * math.cos(t * 2.0 * math.pi)
        pb["Head"].rotation_euler = Euler(
            (math.radians(head_pitch), math.radians(head_yaw), 0.0),
            "XYZ",
        )

        # --- Arms (contra-lateral heavy fist pump!) ---
        ua_lx, ua_lz, fa_lx, hd_lx = _arm_angles_at_phase((t + 0.5) % 1.0)
        ua_rx, ua_rz, fa_rx, hd_rx = _arm_angles_at_phase(t)

        # Remember for downward limbs: local +X = -X, local +Y = -Z, local +Z = -Y
        # Rotating around local Z (+Y -> -X): +rot_z abducts Right arm (-X) outward, -rot_z abducts Left arm (+X) outward!
        pb["UpperArm.L"].rotation_euler = Euler(
            (math.radians(ua_lx), math.radians(-6.0), math.radians(-ua_lz)), "XYZ"
        )
        pb["Forearm.L"].rotation_euler = Euler((math.radians(fa_lx), 0.0, 0.0), "XYZ")
        pb["Hand.L"].rotation_euler = Euler((math.radians(hd_lx), 0.0, 0.0), "XYZ")

        pb["UpperArm.R"].rotation_euler = Euler(
            (math.radians(ua_rx), math.radians(6.0), math.radians(ua_rz)), "XYZ"
        )
        pb["Forearm.R"].rotation_euler = Euler((math.radians(fa_rx), 0.0, 0.0), "XYZ")
        pb["Hand.R"].rotation_euler = Euler((math.radians(hd_rx), 0.0, 0.0), "XYZ")

        # --- Heavy Pauldron Secondary Bounce & Arm Follow-Through (2-frame lag!) ---
        p_bounce_l = 0.028 * math.sin((t_half - 0.18) * 2.0 * math.pi)
        p_bounce_r = 0.028 * math.sin((t_half - 0.18) * 2.0 * math.pi)
        pb["Pauldron.L"].location = Vector((0.0, p_bounce_l, 0.0))
        pb["Pauldron.L"].rotation_euler = Euler(
            (math.radians(ua_lx * 0.16), 0.0, math.radians(-4.0 - 3.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))),
            "XYZ",
        )
        pb["Pauldron.R"].location = Vector((0.0, p_bounce_r, 0.0))
        pb["Pauldron.R"].rotation_euler = Euler(
            (math.radians(ua_rx * 0.16), 0.0, math.radians(4.0 + 3.0 * math.sin((t_half - 0.18) * 2.0 * math.pi))),
            "XYZ",
        )

        # --- Spinning Twin Propellers (2 full revolutions = 720° per 24-frame loop!) ---
        # Using linear monotonic angle from frame 1..25 so interpolation never reverses
        u_lin = (frame - 1) / float(cycle_frames)
        spin_rad = u_lin * 4.0 * math.pi  # 2 full spins per second
        pb["Propeller.L"].rotation_euler = Euler((0.0, spin_rad, 0.0), "XYZ")
        pb["Propeller.R"].rotation_euler = Euler((0.0, -spin_rad, 0.0), "XYZ")

        # --- Vibrating Boiler Pressure Gauge Needle (spikes on each heavy footfall!) ---
        if "GaugeNeedle" in pb:
            jitter = (
                22.0 * math.sin(t_half * 2.0 * math.pi + 0.4)
                + 9.0 * math.sin(t * 12.0 * math.pi)
            )
            pb["GaugeNeedle"].rotation_euler = Euler((0.0, math.radians(jitter), 0.0), "XYZ")

        # --- Calibrate Pelvis Vertical Offset (local +Y = world +Z) against ground Z=0 ---
        depsgraph = bpy.context.evaluated_depsgraph_get()
        depsgraph.update()
        min_z = min(_lowest_world_z(foot_l, depsgraph), _lowest_world_z(foot_r, depsgraph))
        target_clearance = _eval_periodic_curve(t_half, clearance_keys)
        pelvis_dz = target_clearance - min_z
        pb["Pelvis"].location = Vector((pelvis_sway_x, pelvis_dz, 0.0))

        # Keyframe every animated pose bone at this frame
        for bname in pb.keys():
            if bname == "Root":
                continue
            pbone = pb[bname]
            pbone.keyframe_insert(data_path="rotation_euler", frame=frame)
            if bname in ("Pelvis", "Pauldron.L", "Pauldron.R"):
                pbone.keyframe_insert(data_path="location", frame=frame)

    # Set linear interpolation on propellers & smooth auto-clamped on body
    for fc in _get_fcurves(arm_obj):
        is_prop = "Propeller" in fc.data_path
        for kp in fc.keyframe_points:
            kp.interpolation = "LINEAR" if is_prop else "BEZIER"
            if not is_prop:
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"

    # --- Animate Billowing Steam Puffs (seamless staggered loop!) ---
    steam_objs = meta["steam_objs"]
    for side, key in ((1, "L"), (-1, "R")):
        puffs = steam_objs[key]
        n_p = len(puffs)
        base_pos = Vector((side * 0.48, 0.34, 3.22))
        for idx, puff in enumerate(puffs):
            offset = idx / float(n_p)
            for frame in range(1, cycle_frames + 2):
                u = (((frame - 1) / float(cycle_frames)) + offset) % 1.0
                # Rise up (+Z), stream backward (+Y as mech charges toward -Y!), gentle outward swirl
                dx = side * (0.04 + 0.14 * u + 0.04 * math.sin(u * 4.0 * math.pi + idx))
                dy = 0.04 + 0.88 * (u ** 1.15)
                dz = 0.02 + 0.82 * (u ** 0.85)
                puff.location = base_pos + Vector((dx, dy, dz))
                # Grow swiftly out of chimney, peak mid-plume, shrink cleanly to 0 before wrapping!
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

    # Helmet tiny whistle steam wisps (delicate diagonal stream up-left & back)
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

    # --- Animate Scrolling Cobblestone Floor Texture (matches mech stride speed!) ---
    floor_mat = mats.get("floor")
    if floor_mat and floor_mat.node_tree:
        mapping = floor_mat.node_tree.nodes.get("FloorMapping")
        if mapping:
            # One full stride (2 steps) covers ~2.4 m toward -Y, so scroll texture +Y by -2.4
            loc_in = mapping.inputs["Location"]
            loc_in.default_value = (0.0, 0.0, 0.0)
            loc_in.keyframe_insert(data_path="default_value", frame=1)
            loc_in.default_value = (0.0, -2.4, 0.0)
            loc_in.keyframe_insert(data_path="default_value", frame=cycle_frames + 1)
            for fc in _get_fcurves(floor_mat.node_tree):
                for kp in fc.keyframe_points:
                    kp.interpolation = "LINEAR"

    # Set current frame to frame 1 (dynamic stride!) or 1 for hero pose
    scene.frame_set(1)
    return action
