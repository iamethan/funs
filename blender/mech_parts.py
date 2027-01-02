"""High-detail hard-surface geometry modules for the Steampunk Boiler Mech.

Coordinate convention (standard Blender):
  - Forward: -Y  (front view Numpad 1 looks from -Y toward +Y)
  - Right (character's right, viewer's left in front view): -X
  - Left  (character's left, viewer's right in front view): +X
  - Up: +Z, ground plane at Z = 0.0
"""

import math
import bpy
import bmesh
from mathutils import Matrix, Vector, Euler

from mesh_utils import (
    create_object_from_bmesh,
    bm_add_cylinder,
    bm_add_sphere,
    bm_add_box,
    bm_add_dome,
    bm_add_torus,
    bm_add_rivet_ring,
    bm_add_cog_gear,
    bm_add_tube,
    bm_add_flange_ring,
    bm_add_propeller_blade,
    bm_add_curved_armor_plate,
)


def _mat_list(mats):
    """Consistent material slot order used by every multi-material mech mesh."""
    return [
        mats["brass"],        # 0: Primary burnished copper-brass armor
        mats["brass_dark"],   # 1: Aged antique bronze trim, rivets, pipes, flanges
        mats["iron"],         # 2: Dark charcoal cast-iron mechanical frame & limbs
        mats["iron_dark"],    # 3: Deep soot-black mechanical recesses & needle
        mats["glow_goggle"],  # 4: Bright pale ice-white goggles
        mats["glow_red"],     # 5: Fiery red-orange respirator valve
        mats["glow_amber"],   # 6: Warm amber boiler core & lower furnace lamp
        mats["gauge_dial"],   # 7: Pressure gauge parchment dial texture
    ]


M_BRASS = 0
M_BRONZE = 1
M_IRON = 2
M_DARK = 3
M_GOGGLE = 4
M_RED = 5
M_AMBER = 6
M_DIAL = 7


def _rot_x(deg):
    return Matrix.Rotation(math.radians(deg), 4, "X")


def _rot_y(deg):
    return Matrix.Rotation(math.radians(deg), 4, "Y")


def _rot_z(deg):
    return Matrix.Rotation(math.radians(deg), 4, "Z")


def _tr(x, y, z):
    return Matrix.Translation((x, y, z))


def _euler_m(rx=0.0, ry=0.0, rz=0.0):
    return Euler((math.radians(rx), math.radians(ry), math.radians(rz)), "XYZ").to_matrix().to_4x4()


# ---------------------------------------------------------------------------
# 1. TORSO, GIANT CHEST GEAR, BOILER DOME, BACKPACK & TWIN SMOKESTACKS
# ---------------------------------------------------------------------------
def build_torso_and_backpack(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    # --- Inner dark cast-iron mechanical chassis ---
    bm_add_sphere(
        bm, radius=1.0, segments=28, ring_count=18,
        matrix=_tr(0.0, 0.04, 1.66) @ Matrix.Diagonal((0.63, 0.54, 0.56, 1.0)),
        mat_idx=M_IRON,
    )

    # Lower mechanical waist/abdomen iron housing & hydraulic ribs
    bm_add_cylinder(
        bm, radius_bottom=0.45, radius_top=0.56, depth=0.36, segments=24,
        matrix=_tr(0.0, 0.03, 1.24), mat_idx=M_IRON, bevel_ends=0.02,
    )
    for side in (-1, 1):
        for i in range(3):
            z_rib = 1.20 + i * 0.10
            m_rib = _tr(side * 0.48, -0.10, z_rib) @ _euler_m(0, side * 14, side * -18)
            bm_add_box(bm, (0.14, 0.28, 0.055), matrix=m_rib, bevel=0.012, mat_idx=M_IRON)
        bm_add_tube(
            bm,
            [
                (side * 0.34, -0.34, 1.12),
                (side * 0.48, -0.22, 1.18),
                (side * 0.54, 0.04, 1.28),
                (side * 0.48, 0.32, 1.42),
            ],
            radius=0.042, segments=12, samples_per_seg=6,
            corrugation_amp=0.005, corrugation_freq=14.0, mat_idx=M_IRON,
        )

    # --- Sweeping Burnished Brass Barrel Hull Armor ---
    bm_add_sphere(
        bm, radius=1.0, segments=32, ring_count=20,
        matrix=_tr(0.0, 0.01, 1.68) @ Matrix.Diagonal((0.68, 0.56, 0.58, 1.0)),
        mat_idx=M_BRASS,
    )
    # Horizontal lower chest brass trim band
    bm_add_curved_armor_plate(
        bm, radius_x=0.58, radius_y=0.50, height=0.14,
        arc_start_deg=-155, arc_end_deg=-25, thickness=0.04,
        seg_arc=20, seg_z=3, taper_top=1.04, taper_bottom=0.94,
        matrix=_tr(0.0, 0.02, 1.16), mat_idx=M_BRASS,
    )
    # Upper collar armor yoke framing the recessed head
    bm_add_curved_armor_plate(
        bm, radius_x=0.55, radius_y=0.46, height=0.22,
        arc_start_deg=-158, arc_end_deg=-22, thickness=0.048,
        seg_arc=20, seg_z=4, taper_top=0.84, taper_bottom=1.04,
        matrix=_tr(0.0, -0.02, 2.08), mat_idx=M_BRASS,
    )
    # Dark cast-iron rear neck shroud behind helmet
    bm_add_curved_armor_plate(
        bm, radius_x=0.47, radius_y=0.39, height=0.26,
        arc_start_deg=20, arc_end_deg=160, thickness=0.052,
        seg_arc=16, seg_z=4, taper_top=0.80, taper_bottom=1.04,
        matrix=_tr(0.0, 0.06, 2.18), mat_idx=M_IRON,
    )
    for i in range(9):
        ang = math.radians(-145 + i * (110.0 / 8.0))
        rx = 0.47 * math.cos(ang)
        ry = -0.02 + 0.40 * math.sin(ang)
        bm_add_sphere(bm, 0.017, segments=8, ring_count=6,
                      matrix=_tr(rx, ry, 2.16), mat_idx=M_BRONZE)

    # --- GIANT CHEST COG / GEAR & PROTRUDING DOMED BOILER HATCH ---
    chest_center = Vector((0.0, -0.49, 1.61))
    m_chest = _tr(*chest_center) @ _rot_x(86.0)

    # Dark cast-iron recess drum behind gear
    bm_add_cylinder(
        bm, radius_bottom=0.51, radius_top=0.49, depth=0.14, segments=32,
        matrix=m_chest @ _tr(0, 0, -0.04), mat_idx=M_DARK,
    )
    # Iconic 16-tooth heavy brass cog ring
    bm_add_cog_gear(
        bm,
        inner_radius=0.36,
        root_radius=0.47,
        tip_radius=0.575,
        thickness=0.105,
        num_teeth=16,
        tooth_fill=0.50,
        tooth_taper=0.74,
        matrix=m_chest @ _tr(0, 0, 0.03),
        mat_idx=M_BRASS,
        bevel=0.009,
    )
    # Stepped inner bronze bezel collar inside gear
    bm_add_torus(
        bm, major_radius=0.415, minor_radius=0.032, major_seg=36, minor_seg=12,
        matrix=m_chest @ _tr(0, 0, 0.075), mat_idx=M_BRONZE,
    )
    # 16 domed rivets ringing the gear collar
    bm_add_rivet_ring(
        bm, radius=0.425, count=16, rivet_radius=0.016, rivet_height=0.014,
        matrix=m_chest @ _tr(0, 0, 0.088), phase=math.pi / 16.0, mat_idx=M_BRONZE,
    )
    # Protruding primary domed brass boiler hatch
    bm_add_dome(
        bm, radius=0.39, height=0.25, segments=36, rings=12,
        matrix=m_chest @ _tr(0, 0, 0.05), cap_bottom=True, mat_idx=M_BRASS,
    )
    # Stepped concentric dark seam groove & inner brass dome cap
    bm_add_torus(
        bm, major_radius=0.255, minor_radius=0.017, major_seg=32, minor_seg=10,
        matrix=m_chest @ _tr(0, 0, 0.235), mat_idx=M_DARK,
    )
    bm_add_dome(
        bm, radius=0.245, height=0.105, segments=32, rings=8,
        matrix=m_chest @ _tr(0, 0, 0.235), cap_bottom=True, mat_idx=M_BRASS,
    )
    # 10 rivets on inner dome
    bm_add_rivet_ring(
        bm, radius=0.205, count=10, rivet_radius=0.013, rivet_height=0.012,
        matrix=m_chest @ _tr(0, 0, 0.292), mat_idx=M_BRONZE,
    )
    # Central boiler eye bezel + glowing warm amber core lens
    bm_add_cylinder(
        bm, radius_bottom=0.090, radius_top=0.076, depth=0.068, segments=24,
        matrix=m_chest @ _tr(0, 0, 0.325), mat_idx=M_BRONZE, bevel_ends=0.008,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.063, radius_top=0.063, depth=0.04, segments=24,
        matrix=m_chest @ _tr(0, 0, 0.345), mat_idx=M_DARK,
    )
    bm_add_dome(
        bm, radius=0.054, height=0.032, segments=20, rings=6,
        matrix=m_chest @ _tr(0, 0, 0.352), mat_idx=M_AMBER,
    )

    # --- LOWER-LEFT (+X) FURNACE LAMP / VIEWPORT ---
    m_lamp = _tr(0.28, -0.46, 1.15) @ _euler_m(96.0, 0.0, -24.0)
    bm_add_cylinder(
        bm, radius_bottom=0.095, radius_top=0.084, depth=0.11, segments=20,
        matrix=m_lamp, mat_idx=M_IRON, bevel_ends=0.008,
    )
    bm_add_torus(
        bm, major_radius=0.075, minor_radius=0.016, major_seg=20, minor_seg=10,
        matrix=m_lamp @ _tr(0, 0, 0.052), mat_idx=M_BRONZE,
    )
    bm_add_dome(
        bm, radius=0.062, height=0.030, segments=18, rings=6,
        matrix=m_lamp @ _tr(0, 0, 0.046), mat_idx=M_AMBER,
    )

    # --- COLLAR STEAM PIPES & PROMINENT CORRUGATED BREATHING HOSES ---
    for side in (-1, 1):
        # Heavy arched brass steam pipes flanking neck over shoulders to backpack
        pipe_pts = [
            (side * 0.27, -0.43, 2.02),
            (side * 0.44, -0.32, 2.12),
            (side * 0.50, -0.08, 2.27),
            (side * 0.47, 0.18, 2.34),
            (side * 0.44, 0.36, 2.28),
        ]
        bm_add_tube(
            bm, pipe_pts, radius=0.042, segments=14, samples_per_seg=8,
            corrugation_amp=0.0, mat_idx=M_BRONZE,
        )
        bm_add_flange_ring(bm, (side * 0.44, -0.32, 2.12), (side * 0.4, 0.7, 0.5),
                           radius=0.042, thickness=0.036, width=0.019, mat_idx=M_BRASS)
        bm_add_flange_ring(bm, (side * 0.50, -0.08, 2.27), (0.0, 0.9, 0.35),
                           radius=0.042, thickness=0.036, width=0.019, mat_idx=M_BRASS)

        # Bold corrugated dark-iron breathing hoses routed cleanly ABOVE the chest gear teeth!
        hose_pts = [
            (side * 0.125, -0.49, 2.16),
            (side * 0.24, -0.55, 2.11),
            (side * 0.38, -0.47, 2.07),
            (side * 0.45, -0.34, 2.08),
        ]
        bm_add_tube(
            bm, hose_pts, radius=0.046, segments=16, samples_per_seg=9,
            corrugation_amp=0.0095, corrugation_freq=14.0, mat_idx=M_IRON,
        )
        bm_add_flange_ring(bm, (side * 0.44, -0.36, 2.08), (side * 0.4, 0.85, 0.15),
                           radius=0.050, thickness=0.044, width=0.020, mat_idx=M_BRONZE)

    # --- HEAVY BOILER BACKPACK HOUSING ---
    bm_add_box(
        bm, (1.06, 0.54, 0.92),
        matrix=_tr(0.0, 0.52, 1.84), bevel=0.045, bevel_segments=2, mat_idx=M_IRON,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.25, radius_top=0.25, depth=0.92, segments=24,
        matrix=_tr(0.0, 0.48, 2.26) @ _rot_y(90.0), mat_idx=M_BRASS, bevel_ends=0.025,
    )
    for bx in (-0.30, 0.0, 0.30):
        bm_add_cylinder(
            bm, radius_bottom=0.265, radius_top=0.265, depth=0.055, segments=24,
            matrix=_tr(bx, 0.48, 2.26) @ _rot_y(90.0), mat_idx=M_BRONZE, bevel_ends=0.008,
        )
    bm_add_cylinder(
        bm, radius_bottom=0.28, radius_top=0.28, depth=0.76, segments=24,
        matrix=_tr(0.0, 0.62, 1.62) @ _rot_y(90.0), mat_idx=M_BRONZE, bevel_ends=0.025,
    )
    for i in range(4):
        bm_add_box(
            bm, (0.48, 0.06, 0.04),
            matrix=_tr(0.0, 0.80, 1.92 + i * 0.075) @ _rot_x(18.0),
            bevel=0.006, mat_idx=M_DARK,
        )
    # Rear steam valve handwheel (non-emissive antique bronze + dark iron!)
    m_wheel = _tr(0.0, 0.91, 1.62) @ _rot_x(90.0)
    bm_add_cylinder(bm, 0.032, 0.032, 0.10, segments=12, matrix=m_wheel @ _tr(0, 0, -0.04), mat_idx=M_IRON)
    bm_add_torus(bm, 0.125, 0.020, major_seg=22, minor_seg=10, matrix=m_wheel, mat_idx=M_BRONZE)
    for k in range(4):
        bm_add_cylinder(
            bm, 0.012, 0.012, 0.24, segments=8,
            matrix=m_wheel @ _rot_z(k * 45.0) @ _rot_x(90.0), mat_idx=M_DARK,
        )

    # --- TWIN TALL RIVETED BRASS SMOKESTACKS ---
    for side in (-1, 1):
        sx = side * 0.48
        sy = 0.34
        bm_add_cylinder(
            bm, radius_bottom=0.21, radius_top=0.19, depth=0.26, segments=24,
            matrix=_tr(sx, sy, 2.08), mat_idx=M_IRON, bevel_ends=0.016,
        )
        bm_add_cylinder(
            bm, radius_bottom=0.158, radius_top=0.172, depth=0.96, segments=28,
            matrix=_tr(sx, sy, 2.66), mat_idx=M_BRASS, bevel_ends=0.012,
        )
        bm_add_cylinder(
            bm, radius_bottom=0.180, radius_top=0.180, depth=0.055, segments=28,
            matrix=_tr(sx, sy, 2.52), mat_idx=M_BRONZE, bevel_ends=0.008,
        )
        # Vertical riveted seam strap on front-outer chimney face
        seam_ang = math.radians(-90 + side * 32)
        for rz_i in range(6):
            rz = 2.34 + rz_i * 0.13
            r_here = 0.160 + (rz - 2.18) * (0.014 / 0.96) + 0.008
            rx = sx + r_here * math.cos(seam_ang)
            ry = sy + r_here * math.sin(seam_ang)
            bm_add_sphere(bm, 0.018, segments=8, ring_count=6,
                          matrix=_tr(rx, ry, rz), mat_idx=M_BRONZE)
        # Stepped flared Victorian chimney crown
        bm_add_cylinder(
            bm, radius_bottom=0.178, radius_top=0.205, depth=0.07, segments=28,
            matrix=_tr(sx, sy, 3.10), mat_idx=M_BRONZE, bevel_ends=0.008,
        )
        bm_add_cylinder(
            bm, radius_bottom=0.228, radius_top=0.236, depth=0.105, segments=28,
            matrix=_tr(sx, sy, 3.185), mat_idx=M_BRASS, bevel_ends=0.014,
        )
        # Deep dark soot-lined inner chimney flue
        bm_add_cylinder(
            bm, radius_bottom=0.158, radius_top=0.158, depth=0.04, segments=24,
            matrix=_tr(sx, sy, 3.225), mat_idx=M_DARK,
        )
        # Feeder steam pipe curving into outer base of each smokestack
        bm_add_tube(
            bm,
            [
                (side * 0.64, 0.42, 2.15),
                (side * 0.72, 0.36, 2.32),
                (side * 0.64, 0.34, 2.46),
                (side * 0.56, 0.34, 2.48),
            ],
            radius=0.032, segments=12, samples_per_seg=6, mat_idx=M_BRONZE,
        )

        # Propeller Mount Bracket & Motor Housing
        px = side * 0.62
        py = 0.08
        pz = 2.50
        m_pmount = _tr(px, py, pz) @ _euler_m(12.0, side * 14.0, side * -28.0)
        bm_add_cylinder(
            bm, radius_bottom=0.072, radius_top=0.056, depth=0.22, segments=18,
            matrix=m_pmount @ _rot_x(90.0) @ _tr(0, 0, -0.10),
            mat_idx=M_IRON, bevel_ends=0.01,
        )
        bm_add_box(
            bm, (0.12, 0.24, 0.09),
            matrix=_tr(side * 0.55, 0.22, 2.46) @ _rot_z(side * -22.0),
            bevel=0.012, mat_idx=M_IRON,
        )

    torso_obj = create_object_from_bmesh("Mech_Torso_And_Smokestacks", bm, ml, col)
    return torso_obj


def build_propeller(side, mats, col):
    """Build a spinning 6-blade brass propeller centered at its shaft hub."""
    bm = bmesh.new()
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    px = side * 0.66
    py = -0.02
    pz = 2.52
    m_prop = _tr(px, py, pz) @ _euler_m(102.0, side * -12.0, side * -28.0)

    bm_add_cylinder(
        bm, radius_bottom=0.056, radius_top=0.048, depth=0.085, segments=18,
        matrix=m_prop, mat_idx=M_BRONZE, bevel_ends=0.008,
    )
    bm_add_dome(
        bm, radius=0.048, height=0.042, segments=18, rings=6,
        matrix=m_prop @ _tr(0, 0, 0.04), mat_idx=M_BRASS,
    )
    num_blades = 6
    for i in range(num_blades):
        ang = i * (360.0 / num_blades)
        bm_add_propeller_blade(
            bm,
            length=0.255,
            max_width=0.056,
            thickness=0.011,
            pitch_deg=24.0 * side,
            matrix=m_prop @ _rot_z(ang),
            mat_idx=M_BRASS,
        )

    obj = create_object_from_bmesh(f"Mech_Propeller_{label}", bm, ml, col)
    return obj, Vector((px, py, pz)), (m_prop.to_3x3() @ Vector((0, 0, 1))).normalized()


# ---------------------------------------------------------------------------
# 2. HEAD: RIVETED BRASS HELMET, GLOWING GOGGLES, GAS MASK & WHISTLE PIPE
# ---------------------------------------------------------------------------
def build_head(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    # Dark cast-iron cranium & neck core
    bm_add_sphere(
        bm, radius=0.225, segments=24, ring_count=16,
        matrix=_tr(0.0, -0.26, 2.25), mat_idx=M_IRON,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.175, radius_top=0.185, depth=0.18, segments=20,
        matrix=_tr(0.0, -0.24, 2.11), mat_idx=M_DARK,
    )

    # --- Riveted Domed Brass Helmet ---
    m_helm = _tr(0.0, -0.26, 2.345) @ _rot_x(10.0)
    bm_add_dome(
        bm, radius=0.262, height=0.225, segments=32, rings=12,
        matrix=m_helm, cap_bottom=True, mat_idx=M_BRASS,
    )
    # Flared rolled helmet brim
    bm_add_torus(
        bm, major_radius=0.278, minor_radius=0.024, major_seg=32, minor_seg=10,
        matrix=m_helm @ _tr(0, 0, 0.008), mat_idx=M_BRASS,
    )
    # Flush riveted crest strap seated tight along helmet dome (matched ellipsoidal height!)
    bm_add_torus(
        bm, major_radius=0.258, minor_radius=0.015, major_seg=24, minor_seg=8,
        arc_angle=math.pi,
        matrix=m_helm @ Matrix.Diagonal((1.0, 1.0, 0.87, 1.0)) @ _rot_y(90.0) @ _rot_z(90.0),
        mat_idx=M_BRONZE,
    )
    bm_add_rivet_ring(
        bm, radius=0.262, count=12, rivet_radius=0.013, rivet_height=0.011,
        matrix=m_helm @ _tr(0, 0, 0.032), mat_idx=M_BRONZE,
    )
    for side in (-1, 1):
        bm_add_cylinder(
            bm, radius_bottom=0.068, radius_top=0.056, depth=0.065, segments=16,
            matrix=_tr(side * 0.23, -0.26, 2.26) @ _rot_y(side * 90.0),
            mat_idx=M_BRONZE, bevel_ends=0.008,
        )

    # Tiny Steam Whistle Pipe on Left (+X) Side of Helmet
    m_whistle = _tr(0.22, -0.23, 2.42) @ _euler_m(-10.0, 28.0, 0.0)
    bm_add_cylinder(
        bm, radius_bottom=0.020, radius_top=0.018, depth=0.14, segments=12,
        matrix=m_whistle @ _tr(0, 0, 0.05), mat_idx=M_BRONZE, bevel_ends=0.004,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.026, radius_top=0.026, depth=0.024, segments=12,
        matrix=m_whistle @ _tr(0, 0, 0.115), mat_idx=M_BRASS, bevel_ends=0.004,
    )

    # --- Twin Glowing Round Goggles ---
    for side in (-1, 1):
        gx = side * 0.104
        gy = -0.46
        gz = 2.285
        m_gog = _tr(gx, gy, gz) @ _euler_m(94.0, 0.0, side * -14.0)
        bm_add_cylinder(
            bm, radius_bottom=0.090, radius_top=0.084, depth=0.108, segments=24,
            matrix=m_gog, mat_idx=M_IRON, bevel_ends=0.009,
        )
        bm_add_torus(
            bm, major_radius=0.076, minor_radius=0.015, major_seg=24, minor_seg=10,
            matrix=m_gog @ _tr(0, 0, 0.050), mat_idx=M_DARK,
        )
        bm_add_dome(
            bm, radius=0.066, height=0.026, segments=20, rings=6,
            matrix=m_gog @ _tr(0, 0, 0.044), mat_idx=M_GOGGLE,
        )
    bm_add_box(bm, (0.075, 0.035, 0.030), matrix=_tr(0.0, -0.445, 2.285),
               bevel=0.005, mat_idx=M_IRON)

    # --- Gas Mask Respirator Snout & Deep Fiery RED Core Valve ---
    m_snout = _tr(0.0, -0.465, 2.17) @ _rot_x(108.0)
    bm_add_cylinder(
        bm, radius_bottom=0.112, radius_top=0.084, depth=0.175, segments=20,
        matrix=m_snout, mat_idx=M_IRON, bevel_ends=0.010,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.090, radius_top=0.080, depth=0.046, segments=20,
        matrix=m_snout @ _tr(0, 0, 0.088), mat_idx=M_BRONZE, bevel_ends=0.008,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.065, radius_top=0.065, depth=0.024, segments=20,
        matrix=m_snout @ _tr(0, 0, 0.106), mat_idx=M_DARK,
    )
    bm_add_dome(
        bm, radius=0.053, height=0.028, segments=18, rings=6,
        matrix=m_snout @ _tr(0, 0, 0.112), mat_idx=M_RED,
    )

    for side in (-1, 1):
        m_chk = _tr(side * 0.125, -0.45, 2.16) @ _euler_m(100.0, 0.0, side * -38.0)
        bm_add_cylinder(
            bm, radius_bottom=0.060, radius_top=0.054, depth=0.11, segments=16,
            matrix=m_chk, mat_idx=M_BRONZE, bevel_ends=0.008,
        )

    obj = create_object_from_bmesh("Mech_Head", bm, ml, col)
    return obj


# ---------------------------------------------------------------------------
# 3. PAULDRONS (FLUSH SEAM RIB + PROUDLY MOUNTED CRISP PRESSURE GAUGE & U-PIPE)
# ---------------------------------------------------------------------------
def build_pauldron(side, mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    cx = side * 0.96
    cy = -0.01
    cz = 2.02

    m_base = _tr(cx, cy, cz) @ _rot_y(side * 16.0)

    # Dark cast-iron inner shoulder under-cup
    bm_add_dome(
        bm, radius=0.35, height=0.31, segments=28, rings=10,
        matrix=m_base @ _tr(0, 0, -0.02) @ Matrix.Diagonal((0.98, 1.12, 1.0, 1.0)),
        mat_idx=M_IRON,
    )
    # Massive rounded burnished brass main dome (radius=0.385, height=0.37, Y scaled 1.12 -> rY=0.431)
    bm_add_dome(
        bm, radius=0.385, height=0.37, segments=32, rings=12,
        matrix=m_base @ Matrix.Diagonal((1.0, 1.12, 1.0, 1.0)),
        thickness=0.045, mat_idx=M_BRASS,
    )
    # Lower flared skirt cuff wrapping down over shoulder joint
    bm_add_curved_armor_plate(
        bm, radius_x=0.395, radius_y=0.435, height=0.22,
        arc_start_deg=-175 if side > 0 else -195,
        arc_end_deg=15 if side > 0 else -5,
        thickness=0.042, seg_arc=22, seg_z=4,
        taper_top=0.98, taper_bottom=1.05,
        matrix=m_base @ _tr(0, 0, -0.08), mat_idx=M_BRASS,
    )
    # Flush raised seam strap hugging the exact ellipsoidal dome profile (NO gap!)
    # Dome arch in YZ plane has half-axes (ry = 0.385*1.12 = 0.431, rz = 0.370)
    seam_pts = []
    for i in range(17):
        phi = (i / 16.0) * math.pi  # 0 (back +Y) -> pi/2 (top +Z) -> pi (front -Y)
        py = 0.432 * math.cos(phi)
        pz = 0.372 * math.sin(phi)
        seam_pts.append(Vector((0.0, py, pz)))
    bm_add_tube(
        bm, seam_pts, radius=0.022, segments=10, samples_per_seg=2,
        cap_ends=True, mat_idx=M_BRONZE, matrix=m_base,
    )
    # Rivets along the flush pauldron seam ridge
    for i in range(1, 8):
        phi = (i / 8.0) * math.pi
        py = 0.448 * math.cos(phi)
        pz = 0.386 * math.sin(phi)
        bm_add_sphere(bm, 0.015, segments=8, ring_count=6,
                      matrix=m_base @ _tr(0.0, py, pz), mat_idx=M_BRONZE)

    # Rivet row along lower pauldron border
    for i in range(9):
        ang = math.radians(-160 + i * 20.0) if side < 0 else math.radians(-20 - i * 20.0)
        rx = 0.405 * math.cos(ang)
        ry = 0.445 * math.sin(ang)
        bm_add_sphere(bm, 0.017, segments=8, ring_count=6,
                      matrix=m_base @ _tr(rx, ry, -0.14), mat_idx=M_BRONZE)

    # Heavy circular slotted armor bolt boss on front-outer face
    m_boss = m_base @ _tr(side * 0.25, -0.32, 0.06) @ _euler_m(75.0, 0.0, side * -38.0)
    bm_add_cylinder(bm, 0.072, 0.062, 0.055, segments=18, matrix=m_boss, mat_idx=M_BRONZE, bevel_ends=0.008)
    bm_add_box(bm, (0.085, 0.018, 0.022), matrix=m_boss @ _tr(0, 0, 0.026), bevel=0.003, mat_idx=M_DARK)

    # --- RIGHT PAULDRON (-X, viewer's left) ICONIC ACCESSORIES ---
    gauge_pivot = None
    gauge_axis = None
    gauge_needle_obj = None

    if side < 0:
        # 1. Curved U-shaped brass steam pipe looping out lower-outer side
        u_pts = [
            (-1.24, -0.05, 2.12),
            (-1.46, -0.06, 2.09),
            (-1.50, -0.06, 1.94),
            (-1.41, -0.05, 1.84),
            (-1.20, -0.05, 1.88),
        ]
        bm_add_tube(bm, u_pts, radius=0.042, segments=14, samples_per_seg=8, mat_idx=M_BRASS)
        bm_add_flange_ring(bm, (-1.28, -0.05, 2.12), (-1, 0, 0),
                           radius=0.044, thickness=0.042, width=0.022, mat_idx=M_BRONZE)
        bm_add_flange_ring(bm, (-1.24, -0.05, 1.88), (-1, 0, 0),
                           radius=0.044, thickness=0.042, width=0.022, mat_idx=M_BRONZE)
        bm_add_flange_ring(bm, (-1.49, -0.06, 2.01), (0, 0, 1),
                           radius=0.044, thickness=0.036, width=0.018, mat_idx=M_BRONZE)

        # 2. Prominent Round Pressure Gauge mounted cleanly ABOVE the pauldron crest!
        g_pos = Vector((-1.26, -0.10, 2.47))
        m_gauge = _tr(*g_pos) @ _euler_m(82.0, 0.0, 20.0)

        # Brass mounting stalk bridging pauldron dome to gauge drum
        bm_add_cylinder(
            bm, radius_bottom=0.052, radius_top=0.040, depth=0.22, segments=14,
            matrix=_tr(-1.17, -0.08, 2.31) @ _rot_y(-32.0), mat_idx=M_BRONZE, bevel_ends=0.006,
        )
        bm_add_flange_ring(bm, (-1.13, -0.07, 2.25), (-0.5, 0, 0.86),
                           radius=0.052, thickness=0.032, width=0.020, mat_idx=M_BRASS)

        # Main brass gauge housing drum (Z in [-0.050, +0.050])
        bm_add_cylinder(
            bm, radius_bottom=0.162, radius_top=0.162, depth=0.100, segments=28,
            matrix=m_gauge, mat_idx=M_BRONZE, bevel_ends=0.010,
        )
        # Front polished brass bezel rim (protrudes to Z = +0.070)
        bm_add_torus(
            bm, major_radius=0.150, minor_radius=0.024, major_seg=28, minor_seg=12,
            matrix=m_gauge @ _tr(0, 0, 0.052), mat_idx=M_BRASS,
        )

        # UV-mapped crisp cream dial face seated CLEARLY IN FRONT of housing cap (Z = +0.054!)
        uv_layer = bm.loops.layers.uv.verify()
        dial_segs = 32
        dial_r = 0.140
        center_v = bm.verts.new(m_gauge @ Vector((0, 0, 0.054)))
        ring_v = []
        for i in range(dial_segs):
            th = (i / dial_segs) * 2.0 * math.pi
            ring_v.append(bm.verts.new(m_gauge @ Vector((dial_r * math.cos(th), dial_r * math.sin(th), 0.054))))
        for i in range(dial_segs):
            j = (i + 1) % dial_segs
            f = bm.faces.new((center_v, ring_v[i], ring_v[j]))
            f.material_index = M_DIAL
            th_i = (i / dial_segs) * 2.0 * math.pi
            th_j = (j / dial_segs) * 2.0 * math.pi
            f.loops[0][uv_layer].uv = (0.5, 0.5)
            f.loops[1][uv_layer].uv = (0.5 + 0.48 * math.cos(th_i), 0.5 + 0.48 * math.sin(th_i))
            f.loops[2][uv_layer].uv = (0.5 + 0.48 * math.cos(th_j), 0.5 + 0.48 * math.sin(th_j))

        # Separate 3D Gauge Needle object hovering cleanly in front of dial face (Z = +0.062)
        bm_n = bmesh.new()
        needle_origin = m_gauge @ Vector((0, 0, 0.062))
        m_needle = _tr(*needle_origin) @ _euler_m(82.0, 0.0, 20.0) @ _rot_z(130.0)
        bm_add_cylinder(bm_n, 0.018, 0.016, 0.016, segments=12, matrix=m_needle, mat_idx=M_DARK)
        bm_add_box(bm_n, (0.112, 0.015, 0.008), matrix=m_needle @ _tr(0.042, 0, 0.003),
                   bevel=0.002, mat_idx=M_DARK)
        gauge_needle_obj = create_object_from_bmesh("Mech_Gauge_Needle", bm_n, ml, col)
        gauge_pivot = needle_origin
        gauge_axis = (m_gauge.to_3x3() @ Vector((0, 0, 1))).normalized()

    pauldron_obj = create_object_from_bmesh(f"Mech_Pauldron_{label}", bm, ml, col)
    return pauldron_obj, gauge_needle_obj, gauge_pivot, gauge_axis


# ---------------------------------------------------------------------------
# 4. ARMS: UPPER ARM, MASSIVE ELBOW DRUM, BRASS GAUNTLET & SOLID MECHANICAL FISTS
# ---------------------------------------------------------------------------
def build_arm(side, mats, col):
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    # ---- A. UPPER ARM ----
    bm_ua = bmesh.new()
    bm_add_sphere(bm_ua, 0.22, segments=20, ring_count=14,
                  matrix=_tr(side * 0.94, 0.0, 1.98), mat_idx=M_IRON)
    bm_add_tube(
        bm_ua,
        [
            (side * 0.96, 0.0, 1.96),
            (side * 1.03, 0.01, 1.72),
            (side * 1.08, 0.02, 1.48),
        ],
        radius=0.188, segments=20, samples_per_seg=8,
        corrugation_amp=0.019, corrugation_freq=7.0, mat_idx=M_IRON,
    )
    bm_add_curved_armor_plate(
        bm_ua, radius_x=0.225, radius_y=0.225, height=0.28,
        arc_start_deg=-65 if side > 0 else 115,
        arc_end_deg=65 if side > 0 else 245,
        thickness=0.036, seg_arc=14, seg_z=4,
        matrix=_tr(side * 1.02, 0.01, 1.70) @ _rot_y(side * 9.0), mat_idx=M_BRASS,
    )
    bm_add_cylinder(
        bm_ua, 0.032, 0.032, 0.42, segments=12,
        matrix=_tr(side * 1.18, -0.07, 1.72) @ _rot_y(side * 8.0), mat_idx=M_BRONZE,
    )
    upper_arm_obj = create_object_from_bmesh(f"Mech_UpperArm_{label}", bm_ua, ml, col)

    # ---- B. ELBOW DRUM + FOREARM BRASS GAUNTLET ----
    bm_fa = bmesh.new()
    ex, ey, ez = side * 1.08, 0.02, 1.44

    m_elbow = _tr(ex, ey, ez) @ _rot_y(90.0)
    bm_add_cylinder(bm_fa, 0.20, 0.20, 0.35, segments=24, matrix=m_elbow, mat_idx=M_IRON, bevel_ends=0.018)
    for end_s in (-1, 1):
        bm_add_cylinder(
            bm_fa, 0.148, 0.132, 0.055, segments=20,
            matrix=_tr(ex + end_s * 0.18, ey, ez) @ _rot_y(90.0),
            mat_idx=M_DARK, bevel_ends=0.008,
        )
        bm_add_cylinder(
            bm_fa, 0.090, 0.078, 0.045, segments=16,
            matrix=_tr(ex + end_s * 0.21, ey, ez) @ _rot_y(90.0),
            mat_idx=M_BRONZE, bevel_ends=0.006,
        )
    bm_add_cylinder(
        bm_fa, 0.130, 0.130, 0.25, segments=20,
        matrix=_tr(ex + side * 0.05, ey + 0.14, ez + 0.04) @ _rot_y(90.0),
        mat_idx=M_IRON, bevel_ends=0.012,
    )

    bm_add_cylinder(
        bm_fa, radius_bottom=0.175, radius_top=0.165, depth=0.52, segments=20,
        matrix=_tr(side * 1.10, -0.01, 1.15) @ _rot_x(4.0), mat_idx=M_IRON, bevel_ends=0.012,
    )
    bm_add_cylinder(
        bm_fa, radius_bottom=0.230, radius_top=0.195, depth=0.36, segments=24,
        matrix=_tr(side * 1.10, -0.02, 1.04) @ _rot_x(4.0), mat_idx=M_BRASS, bevel_ends=0.018,
    )
    m_cuff = _tr(side * 1.10, -0.03, 0.90) @ _rot_x(4.0)
    bm_add_cylinder(
        bm_fa, radius_bottom=0.258, radius_top=0.246, depth=0.118, segments=24,
        matrix=m_cuff, mat_idx=M_BRASS, bevel_ends=0.014,
    )
    bm_add_cylinder(
        bm_fa, radius_bottom=0.266, radius_top=0.266, depth=0.030, segments=24,
        matrix=m_cuff @ _tr(0, 0, 0.048), mat_idx=M_BRONZE, bevel_ends=0.005,
    )
    for i in range(10):
        ang = (i / 10.0) * 2.0 * math.pi
        rx = 0.260 * math.cos(ang)
        ry = 0.260 * math.sin(ang)
        bm_add_sphere(bm_fa, 0.017, segments=8, ring_count=6,
                      matrix=m_cuff @ _tr(rx, ry, -0.008), mat_idx=M_BRONZE)

    bm_add_box(
        bm_fa, (0.065, 0.14, 0.34),
        matrix=_tr(side * 1.31, -0.02, 1.06), bevel=0.012, mat_idx=M_BRONZE,
    )
    forearm_obj = create_object_from_bmesh(f"Mech_Forearm_{label}", bm_fa, ml, col)

    # ---- C. MASSIVE SOLID ARTICULATED MECHANICAL FIST ----
    bm_h = bmesh.new()
    hx, hy, hz = side * 1.10, -0.04, 0.84

    bm_add_sphere(bm_h, 0.15, segments=16, ring_count=12,
                  matrix=_tr(hx, hy, hz), mat_idx=M_DARK)
    # Chunky palm block
    bm_add_box(
        bm_h, (0.23, 0.27, 0.19),
        matrix=_tr(hx, hy - 0.01, hz - 0.10), bevel=0.024, mat_idx=M_IRON,
    )
    # Armored brass knuckle / back-of-hand shield
    bm_add_box(
        bm_h, (0.090, 0.26, 0.18),
        matrix=_tr(hx + side * 0.115, hy - 0.01, hz - 0.10), bevel=0.020, mat_idx=M_BRASS,
    )
    bm_add_cylinder(
        bm_h, 0.048, 0.048, 0.27, segments=14,
        matrix=_tr(hx + side * 0.085, hy - 0.01, hz - 0.185) @ _rot_x(90.0),
        mat_idx=M_BRONZE, bevel_ends=0.008,
    )
    # 4 heavy curled articulated fingers
    for f_i in range(4):
        fy = hy - 0.098 + f_i * 0.065
        bm_add_box(
            bm_h, (0.088, 0.054, 0.112),
            matrix=_tr(hx + side * 0.078, fy, hz - 0.235) @ _rot_y(side * -12.0),
            bevel=0.010, mat_idx=M_BRASS if f_i % 2 == 0 else M_BRONZE,
        )
        bm_add_cylinder(
            bm_h, 0.026, 0.026, 0.058, segments=10,
            matrix=_tr(hx + side * 0.052, fy, hz - 0.285) @ _rot_x(90.0), mat_idx=M_DARK,
        )
        bm_add_box(
            bm_h, (0.115, 0.050, 0.070),
            matrix=_tr(hx - side * 0.010, fy, hz - 0.285) @ _rot_y(side * 10.0),
            bevel=0.010, mat_idx=M_IRON,
        )

    # Solid, tightly-seated opposable armored thumb wrapping cleanly across front of palm!
    bm_add_sphere(bm_h, 0.056, segments=12, ring_count=8,
                  matrix=_tr(hx - side * 0.085, hy - 0.10, hz - 0.11), mat_idx=M_DARK)
    bm_add_box(
        bm_h, (0.092, 0.088, 0.115),
        matrix=_tr(hx - side * 0.085, hy - 0.135, hz - 0.16) @ _euler_m(14.0, side * 12.0, 0.0),
        bevel=0.016, mat_idx=M_BRASS,
    )
    bm_add_sphere(bm_h, 0.044, segments=12, ring_count=8,
                  matrix=_tr(hx - side * 0.068, hy - 0.155, hz - 0.215), mat_idx=M_DARK)
    bm_add_box(
        bm_h, (0.115, 0.076, 0.072),
        matrix=_tr(hx - side * 0.015, hy - 0.155, hz - 0.232) @ _euler_m(6.0, side * -12.0, 0.0),
        bevel=0.014, mat_idx=M_BRONZE,
    )

    hand_obj = create_object_from_bmesh(f"Mech_Hand_{label}", bm_h, ml, col)
    return upper_arm_obj, forearm_obj, hand_obj


# ---------------------------------------------------------------------------
# 5. PELVIS, GROIN CODPIECE PLATE & HIGH-CLEARANCE HIP SKIRTS
# ---------------------------------------------------------------------------
def build_pelvis(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    bm_add_box(
        bm, (0.86, 0.52, 0.28),
        matrix=_tr(0.0, 0.02, 0.98), bevel=0.035, mat_idx=M_IRON,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.38, radius_top=0.40, depth=0.22, segments=24,
        matrix=_tr(0.0, 0.02, 1.12), mat_idx=M_DARK, bevel_ends=0.014,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.145, radius_top=0.145, depth=1.00, segments=20,
        matrix=_tr(0.0, 0.0, 0.94) @ _rot_y(90.0), mat_idx=M_DARK, bevel_ends=0.012,
    )

    # Iconic Shield-Shaped Brass Groin / Codpiece Plate
    bm_add_curved_armor_plate(
        bm, radius_x=0.34, radius_y=0.35, height=0.42,
        arc_start_deg=-128, arc_end_deg=-52, thickness=0.048,
        seg_arc=14, seg_z=5, taper_top=1.18, taper_bottom=0.66, bulge_z=0.04,
        matrix=_tr(0.0, -0.04, 0.91), mat_idx=M_BRASS,
    )
    bm_add_box(
        bm, (0.046, 0.055, 0.36),
        matrix=_tr(0.0, -0.39, 0.91) @ _rot_x(-8.0), bevel=0.008, mat_idx=M_BRONZE,
    )
    for rx, rz in ((-0.16, 1.06), (0.16, 1.06), (-0.13, 0.90), (0.13, 0.90), (-0.08, 0.76), (0.08, 0.76)):
        bm_add_sphere(bm, 0.016, segments=8, ring_count=6,
                      matrix=_tr(rx, -0.38, rz), mat_idx=M_BRONZE)

    # Flared high-clearance brass hip/tasset plates (angled cleanly outward so thighs NEVER clip!)
    for side in (-1, 1):
        m_hip = _tr(side * 0.48, 0.01, 1.09) @ _rot_y(side * 28.0)
        bm_add_curved_armor_plate(
            bm, radius_x=0.21, radius_y=0.31, height=0.22,
            arc_start_deg=-55 if side > 0 else 125,
            arc_end_deg=65 if side > 0 else 235,
            thickness=0.040, seg_arc=12, seg_z=3,
            taper_top=0.92, taper_bottom=1.14,
            matrix=m_hip, mat_idx=M_BRASS,
        )
        for dy in (-0.13, 0.0, 0.13):
            bm_add_sphere(bm, 0.015, segments=8, ring_count=6,
                          matrix=m_hip @ _tr(side * 0.22, dy, -0.06), mat_idx=M_BRONZE)

    bm_add_box(
        bm, (0.64, 0.12, 0.28),
        matrix=_tr(0.0, 0.30, 0.98) @ _rot_x(12.0), bevel=0.022, mat_idx=M_BRONZE,
    )

    obj = create_object_from_bmesh("Mech_Pelvis", bm, ml, col)
    return obj


# ---------------------------------------------------------------------------
# 6. LEGS: MUSCULAR DARK-IRON THIGHS, CIRCULAR BRASS KNEES & RIVETED BOOTS
# ---------------------------------------------------------------------------
def build_leg(side, mats, col):
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    # ---- A. THIGH ----
    bm_t = bmesh.new()
    tx = side * 0.46

    bm_add_sphere(bm_t, 0.18, segments=18, ring_count=12,
                  matrix=_tr(tx, 0.0, 0.94), mat_idx=M_DARK)
    # Tapered muscular cast-iron thigh housing
    bm_add_cylinder(
        bm_t, radius_bottom=0.175, radius_top=0.215, depth=0.39, segments=20,
        matrix=_tr(tx, -0.01, 0.77) @ _rot_x(6.0), mat_idx=M_IRON, bevel_ends=0.022,
    )
    # Rounded front armored thigh cowl
    bm_add_curved_armor_plate(
        bm_t, radius_x=0.20, radius_y=0.22, height=0.31,
        arc_start_deg=-145, arc_end_deg=-35, thickness=0.042,
        seg_arc=12, seg_z=4, taper_top=1.08, taper_bottom=0.90, bulge_z=0.025,
        matrix=_tr(tx, -0.01, 0.78) @ _rot_x(6.0), mat_idx=M_IRON,
    )
    # Outer brass hydraulic piston strut
    bm_add_cylinder(
        bm_t, 0.036, 0.036, 0.34, segments=12,
        matrix=_tr(tx + side * 0.20, 0.02, 0.77), mat_idx=M_BRONZE, bevel_ends=0.005,
    )
    thigh_obj = create_object_from_bmesh(f"Mech_Thigh_{label}", bm_t, ml, col)

    # ---- B. KNEE CAP + SHIN GREAVE ----
    bm_s = bmesh.new()
    kx, ky, kz = side * 0.47, -0.02, 0.60

    bm_add_cylinder(
        bm_s, 0.158, 0.158, 0.35, segments=22,
        matrix=_tr(kx, ky, kz) @ _rot_y(90.0), mat_idx=M_DARK, bevel_ends=0.014,
    )
    for end_s in (-1, 1):
        bm_add_cylinder(
            bm_s, 0.098, 0.084, 0.050, segments=16,
            matrix=_tr(kx + end_s * 0.18, ky, kz) @ _rot_y(90.0),
            mat_idx=M_BRONZE, bevel_ends=0.008,
        )

    # ICONIC CIRCULAR RIVETED BRASS KNEE CAP
    m_knee = _tr(kx, ky - 0.175, kz) @ _rot_x(90.0)
    bm_add_cylinder(bm_s, 0.150, 0.138, 0.072, segments=24, matrix=m_knee, mat_idx=M_BRASS, bevel_ends=0.012)
    bm_add_torus(bm_s, 0.122, 0.019, major_seg=24, minor_seg=10, matrix=m_knee @ _tr(0, 0, 0.034), mat_idx=M_BRONZE)
    bm_add_cylinder(bm_s, 0.096, 0.084, 0.044, segments=20, matrix=m_knee @ _tr(0, 0, 0.044), mat_idx=M_DARK)
    bm_add_dome(bm_s, 0.074, 0.040, segments=18, rings=6, matrix=m_knee @ _tr(0, 0, 0.058), mat_idx=M_BRASS)

    # Muscular tapered dark cast-iron shin greave
    bm_add_cylinder(
        bm_s, radius_bottom=0.158, radius_top=0.185, depth=0.39, segments=20,
        matrix=_tr(kx, 0.00, 0.39) @ _rot_x(-4.0), mat_idx=M_IRON, bevel_ends=0.016,
    )
    bm_add_curved_armor_plate(
        bm_s, radius_x=0.182, radius_y=0.195, height=0.31,
        arc_start_deg=-145, arc_end_deg=-35, thickness=0.040,
        seg_arc=12, seg_z=4, taper_top=1.06, taper_bottom=0.92, bulge_z=0.02,
        matrix=_tr(kx, 0.00, 0.39) @ _rot_x(-5.0), mat_idx=M_IRON,
    )
    # Brass ankle collar cuff
    bm_add_cylinder(
        bm_s, radius_bottom=0.184, radius_top=0.172, depth=0.088, segments=20,
        matrix=_tr(kx, 0.00, 0.24), mat_idx=M_BRASS, bevel_ends=0.010,
    )
    bm_add_cylinder(
        bm_s, 0.044, 0.038, 0.34, segments=12,
        matrix=_tr(kx, 0.175, 0.40) @ _rot_x(-8.0), mat_idx=M_BRONZE, bevel_ends=0.006,
    )
    shin_obj = create_object_from_bmesh(f"Mech_Shin_{label}", bm_s, ml, col)

    # ---- C. HEAVY ARMORED BOOT / FOOT ----
    bm_f = bmesh.new()
    fx = side * 0.47

    bm_add_cylinder(
        bm_f, 0.118, 0.118, 0.29, segments=18,
        matrix=_tr(fx, 0.01, 0.20) @ _rot_y(90.0), mat_idx=M_DARK, bevel_ends=0.010,
    )
    for end_s in (-1, 1):
        bm_add_cylinder(
            bm_f, 0.070, 0.060, 0.042, segments=14,
            matrix=_tr(fx + end_s * 0.155, 0.01, 0.20) @ _rot_y(90.0),
            mat_idx=M_BRONZE, bevel_ends=0.006,
        )

    # Heavy dark-iron treaded sole resting cleanly at Z = 0.00
    bm_add_box(
        bm_f, (0.33, 0.52, 0.072),
        matrix=_tr(fx, -0.08, 0.036), bevel=0.015, mat_idx=M_IRON,
    )
    bm_add_box(
        bm_f, (0.28, 0.35, 0.125),
        matrix=_tr(fx, -0.02, 0.12), bevel=0.022, mat_idx=M_IRON,
    )
    # Domed riveted brass toe cap
    bm_add_dome(
        bm_f, radius=0.172, height=0.160, segments=24, rings=10,
        matrix=_tr(fx, -0.16, 0.060) @ Matrix.Diagonal((0.92, 1.16, 1.0, 1.0)),
        mat_idx=M_BRASS,
    )
    bm_add_torus(
        bm_f, major_radius=0.160, minor_radius=0.019, major_seg=22, minor_seg=8,
        arc_angle=math.pi,
        matrix=_tr(fx, -0.165, 0.074) @ _rot_z(180.0) @ Matrix.Diagonal((0.95, 1.16, 1.0, 1.0)),
        mat_idx=M_BRONZE,
    )
    for i in range(5):
        ang = math.radians(-160 + i * 35.0)
        rx = fx + 0.150 * math.cos(ang)
        ry = -0.165 + 0.180 * math.sin(ang)
        bm_add_sphere(bm_f, 0.016, segments=8, ring_count=6,
                      matrix=_tr(rx, ry, 0.118), mat_idx=M_BRONZE)

    bm_add_box(
        bm_f, (0.29, 0.135, 0.125),
        matrix=_tr(fx, 0.135, 0.118), bevel=0.018, mat_idx=M_BRONZE,
    )

    foot_obj = create_object_from_bmesh(f"Mech_Foot_{label}", bm_f, ml, col)
    return thigh_obj, shin_obj, foot_obj


# ---------------------------------------------------------------------------
# 7. STYLIZED BILLOWING STEAM PUFFS (SMOKESTACKS + HELMET WHISTLE)
# ---------------------------------------------------------------------------
def build_steam_puff_mesh(name, base_radius, seed_idx, mat_steam, col):
    """Build an organic multi-lobe cloud puff cluster centered at local origin."""
    bm = bmesh.new()
    offsets = [
        (0.0, 0.0, 0.0, 1.00),
        (0.58 * math.cos(seed_idx * 1.7), 0.48 * math.sin(seed_idx * 1.7), 0.28, 0.80),
        (-0.52 * math.sin(seed_idx * 2.3), 0.55 * math.cos(seed_idx * 2.3), -0.12, 0.75),
        (0.30 * math.cos(seed_idx * 3.1 + 1.0), -0.44 * math.sin(seed_idx * 3.1), 0.36, 0.68),
        (-0.35 * math.cos(seed_idx * 1.3), -0.35 * math.sin(seed_idx * 1.9), 0.42, 0.58),
    ]
    for ox, oy, oz, sc in offsets:
        bm_add_sphere(
            bm,
            radius=base_radius * sc,
            segments=16,
            ring_count=12,
            matrix=_tr(ox * base_radius, oy * base_radius, oz * base_radius),
            mat_idx=0,
        )
    obj = create_object_from_bmesh(name, bm, mat_steam, col, smooth_angle=180.0)
    return obj


# ---------------------------------------------------------------------------
# MASTER BUILDER
# ---------------------------------------------------------------------------
def build_all_mech_parts(mats, mech_col, fx_col):
    """Create all mech assemblies and return part-to-bone mapping + metadata."""
    bone_parts = {}
    meta = {}

    torso = build_torso_and_backpack(mats, mech_col)
    bone_parts["Spine"] = [torso]

    head = build_head(mats, mech_col)
    bone_parts["Head"] = [head]

    pelvis = build_pelvis(mats, mech_col)
    bone_parts["Pelvis"] = [pelvis]

    for side in (-1, 1):
        label = "L" if side > 0 else "R"
        prop_obj, prop_pos, prop_axis = build_propeller(side, mats, mech_col)
        bone_parts[f"Propeller.{label}"] = [prop_obj]
        meta[f"prop_{label}"] = (prop_pos, prop_axis)

    for side in (-1, 1):
        label = "L" if side > 0 else "R"
        pauldron_obj, needle_obj, g_pivot, g_axis = build_pauldron(side, mats, mech_col)
        bone_parts[f"Pauldron.{label}"] = [pauldron_obj]
        if needle_obj is not None:
            bone_parts["GaugeNeedle"] = [needle_obj]
            meta["gauge_needle"] = (g_pivot, g_axis)

    for side in (-1, 1):
        label = "L" if side > 0 else "R"
        ua, fa, hand = build_arm(side, mats, mech_col)
        bone_parts[f"UpperArm.{label}"] = [ua]
        bone_parts[f"Forearm.{label}"] = [fa]
        bone_parts[f"Hand.{label}"] = [hand]

    for side in (-1, 1):
        label = "L" if side > 0 else "R"
        th, sh, ft = build_leg(side, mats, mech_col)
        bone_parts[f"Thigh.{label}"] = [th]
        bone_parts[f"Shin.{label}"] = [sh]
        bone_parts[f"Foot.{label}"] = [ft]

    steam_objs = {"L": [], "R": [], "whistle": []}
    for side, key in ((1, "L"), (-1, "R")):
        for i in range(6):
            puff = build_steam_puff_mesh(
                f"SteamPuff_{key}_{i + 1}",
                base_radius=0.17,
                seed_idx=i * 3 + (1 if side > 0 else 2),
                mat_steam=mats["steam"],
                col=fx_col,
            )
            puff.location = Vector((side * 0.48, 0.34, 3.24))
            steam_objs[key].append(puff)

    for i in range(4):
        puff = build_steam_puff_mesh(
            f"SteamPuff_Whistle_{i + 1}",
            base_radius=0.032,
            seed_idx=20 + i,
            mat_steam=mats["steam"],
            col=fx_col,
        )
        puff.location = Vector((0.28, -0.22, 2.56))
        steam_objs["whistle"].append(puff)

    meta["steam_objs"] = steam_objs
    return bone_parts, meta
