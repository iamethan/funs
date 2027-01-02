"""Stylized 3D geometry modules for the Flame-Haired Dwarf Hammer & Shield Warrior.

Coordinate convention (standard Blender):
  - Forward: -Y  (front view looks from -Y toward +Y)
  - Right (character's right, viewer's left): -X  (Warhammer side!)
  - Left  (character's left, viewer's right): +X  (Heater Shield side!)
  - Up: +Z, boots resting cleanly at Z = 0.0
"""

import math
import bmesh
from mathutils import Matrix, Vector, Euler

from mesh_utils import (
    create_object_from_bmesh,
    bm_add_cylinder,
    bm_add_sphere,
    bm_add_box,
    bm_add_dome,
    bm_add_torus,
    bm_add_curved_armor_plate,
)


def _mat_list(mats):
    return [
        mats["steel_light"],   # 0
        mats["steel_dark"],    # 1
        mats["skin"],          # 2
        mats["hair_orange"],   # 3
        mats["flame_yellow"],  # 4
        mats["wood"],          # 5
        mats["leather"],       # 6
        mats["leather_dark"],  # 7
        mats["eye_dark"],      # 8
        mats["eye_orange"],    # 9
        mats["teeth"],         # 10
    ]


M_STEEL = 0
M_STEEL_DK = 1
M_SKIN = 2
M_ORANGE = 3
M_YELLOW = 4
M_WOOD = 5
M_LEATHER = 6
M_LEATHER_DK = 7
M_EYE_DK = 8
M_EYE_OR = 9
M_TEETH = 10


def _tr(x, y, z):
    return Matrix.Translation((x, y, z))


def _rx(deg):
    return Matrix.Rotation(math.radians(deg), 4, "X")


def _ry(deg):
    return Matrix.Rotation(math.radians(deg), 4, "Y")


def _rz(deg):
    return Matrix.Rotation(math.radians(deg), 4, "Z")


def _em(rx=0.0, ry=0.0, rz=0.0):
    return Euler((math.radians(rx), math.radians(ry), math.radians(rz)), "XYZ").to_matrix().to_4x4()


def _bm_add_tapered_strand(bm, pts_and_radii, segments=12, mat_idx=M_ORANGE,
                           scale_xy=(1.0, 0.72), matrix=Matrix.Identity(4)):
    """Sweep a smooth variable-radius organic strand (for beard locks, mustache, flame tongues!)."""
    if len(pts_and_radii) < 2:
        return
    pts = [Vector(p[0]) for p in pts_and_radii]
    rads = [p[1] for p in pts_and_radii]

    tangents = []
    for i in range(len(pts)):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == len(pts) - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        tangents.append(t)

    ref = Vector((0, 0, 1)) if abs(tangents[0].z) < 0.85 else Vector((1, 0, 0))
    normal = (ref - tangents[0] * ref.dot(tangents[0])).normalized()
    normals = [normal]
    for i in range(1, len(pts)):
        ax = tangents[i - 1].cross(tangents[i])
        if ax.length > 1e-6:
            ang = math.acos(max(-1.0, min(1.0, tangents[i - 1].dot(tangents[i]))))
            normal = (Matrix.Rotation(ang, 3, ax.normalized()) @ normal).normalized()
        normals.append(normal)

    rings = []
    sx, sy = scale_xy
    for i, (p, r) in enumerate(zip(pts, rads)):
        t = tangents[i]
        n = normals[i]
        b = t.cross(n).normalized()
        ring = []
        r_safe = max(r, 0.0025)
        for s in range(segments):
            a = (s / segments) * 2.0 * math.pi
            off = (n * (math.cos(a) * sx) + b * (math.sin(a) * sy)) * r_safe
            ring.append(bm.verts.new(matrix @ (p + off)))
        rings.append(ring)

    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segments):
            sn = (s + 1) % segments
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.material_index = mat_idx

    f0 = bm.faces.new(list(reversed(rings[0])))
    f0.material_index = mat_idx
    f1 = bm.faces.new(rings[-1])
    f1.material_index = mat_idx


def _bm_add_extruded_polygon(bm, pts_2d, depth, curve_z=0.0, matrix=Matrix.Identity(4),
                             mat_idx=M_STEEL, bevel=0.0):
    """Create a thick (optionally gently convex toward +Z) 2D shape extruded along local Z."""
    n = len(pts_2d)
    half_d = depth * 0.5
    front_v = []
    back_v = []
    cx = sum(p[0] for p in pts_2d) / n
    cy = sum(p[1] for p in pts_2d) / n
    max_r = max(math.hypot(p[0] - cx, p[1] - cy) for p in pts_2d) or 1.0

    for x, y in pts_2d:
        r_norm = math.hypot(x - cx, y - cy) / max_r
        bulge = curve_z * (1.0 - r_norm * r_norm)
        front_v.append(bm.verts.new(matrix @ Vector((x, y, half_d + bulge))))
        back_v.append(bm.verts.new(matrix @ Vector((x, y, -half_d + bulge))))

    faces = []
    f_front = bm.faces.new(front_v)
    f_front.material_index = mat_idx
    faces.append(f_front)
    f_back = bm.faces.new(list(reversed(back_v)))
    f_back.material_index = mat_idx
    faces.append(f_back)

    for i in range(n):
        j = (i + 1) % n
        f_side = bm.faces.new((front_v[i], back_v[i], back_v[j], front_v[j]))
        f_side.material_index = mat_idx
        faces.append(f_side)

    if bevel > 0.0:
        edges = list({e for f in faces for e in f.edges})
        bev = bmesh.ops.bevel(
            bm, geom=edges, offset=bevel, offset_type="OFFSET",
            segments=2, profile=0.5, affect="EDGES", clamp_overlap=True,
            material=mat_idx,
        )
        for f in bev.get("faces", []):
            f.material_index = mat_idx
    return faces


# ---------------------------------------------------------------------------
# 1. TORSO: ROUNDED STEEL CUIRASS & COLLAR
# ---------------------------------------------------------------------------
def build_torso(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    bm_add_sphere(
        bm, radius=1.0, segments=28, ring_count=18,
        matrix=_tr(0.0, 0.01, 1.04) @ Matrix.Diagonal((0.42, 0.33, 0.32, 1.0)),
        mat_idx=M_STEEL,
    )
    bm_add_torus(
        bm, major_radius=0.25, minor_radius=0.048, major_seg=28, minor_seg=10,
        matrix=_tr(0.0, -0.01, 1.29) @ _rx(10.0), mat_idx=M_STEEL,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.20, radius_top=0.18, depth=0.14, segments=20,
        matrix=_tr(0.0, 0.0, 1.32), mat_idx=M_STEEL_DK, bevel_ends=0.01,
    )
    bm_add_torus(
        bm, major_radius=0.355, minor_radius=0.025, major_seg=28, minor_seg=10,
        matrix=_tr(0.0, 0.01, 0.84) @ Matrix.Diagonal((1.05, 0.84, 1.0, 1.0)),
        mat_idx=M_STEEL_DK,
    )
    for side in (-1, 1):
        for zi in range(3):
            rz = 0.94 + zi * 0.11
            bm_add_sphere(bm, 0.015, segments=8, ring_count=6,
                          matrix=_tr(side * 0.39, -0.08, rz), mat_idx=M_STEEL_DK)
    bm_add_box(
        bm, (0.09, 0.08, 0.38),
        matrix=_tr(0.0, 0.33, 1.06) @ _rx(-8.0), bevel=0.018, mat_idx=M_STEEL_DK,
    )
    for side in (-1, 1):
        bm_add_box(
            bm, (0.06, 0.04, 0.44),
            matrix=_tr(side * 0.15, 0.32, 1.06) @ _em(-6.0, side * 14.0, 0.0),
            bevel=0.008, mat_idx=M_LEATHER_DK,
        )

    return create_object_from_bmesh("Dwarf_Torso", bm, ml, col)


# ---------------------------------------------------------------------------
# 2. LAYERED 2-TIER STEEL PAULDRONS
# ---------------------------------------------------------------------------
def build_pauldron(side, mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    cx = side * 0.49
    cy = 0.01
    cz = 1.22
    m_base = _tr(cx, cy, cz) @ _ry(side * 24.0)

    bm_add_dome(
        bm, radius=0.22, height=0.20, segments=26, rings=10,
        matrix=m_base @ Matrix.Diagonal((1.05, 1.15, 1.0, 1.0)),
        thickness=0.028, mat_idx=M_STEEL,
    )
    bm_add_curved_armor_plate(
        bm, radius_x=0.235, radius_y=0.255, height=0.14,
        arc_start_deg=-155 if side > 0 else -195,
        arc_end_deg=15 if side > 0 else -25,
        thickness=0.026, seg_arc=18, seg_z=3,
        taper_top=0.95, taper_bottom=1.10,
        matrix=m_base @ _tr(0, 0, -0.05), mat_idx=M_STEEL,
    )
    bm_add_torus(
        bm, major_radius=0.228, minor_radius=0.014, major_seg=24, minor_seg=8,
        matrix=m_base @ _tr(0, 0, 0.01) @ Matrix.Diagonal((1.04, 1.12, 1.0, 1.0)),
        mat_idx=M_STEEL_DK,
    )
    for i in range(4):
        ang = math.radians(-120 + i * 35.0) if side < 0 else math.radians(-60 - i * 35.0)
        rx = 0.24 * math.cos(ang)
        ry = 0.26 * math.sin(ang)
        bm_add_sphere(bm, 0.013, segments=8, ring_count=6,
                      matrix=m_base @ _tr(rx, ry, -0.09), mat_idx=M_STEEL_DK)

    return create_object_from_bmesh(f"Dwarf_Pauldron_{label}", bm, ml, col)


# ---------------------------------------------------------------------------
# 3. HEAD: LARGE EXPRESSIVE HEROIC DWARF FACE, FIERCE EYES, BROWS, GRIN & HAIR
# ---------------------------------------------------------------------------
def build_head(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    # Big heroic stylized dwarf head (slightly larger & cleaner forward face plane!)
    bm_add_sphere(
        bm, radius=1.0, segments=28, ring_count=18,
        matrix=_tr(0.0, -0.03, 1.56) @ Matrix.Diagonal((0.255, 0.240, 0.250, 1.0)),
        mat_idx=M_SKIN,
    )
    # Chiseled wide dwarf jaw & cheek structure
    bm_add_box(
        bm, (0.39, 0.29, 0.22),
        matrix=_tr(0.0, -0.085, 1.48), bevel=0.07, bevel_segments=3, mat_idx=M_SKIN,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.15, radius_top=0.16, depth=0.16, segments=18,
        matrix=_tr(0.0, 0.0, 1.35), mat_idx=M_SKIN,
    )

    # --- Prominent Chunky Comic Dwarf Nose! ---
    bm_add_sphere(
        bm, radius=1.0, segments=16, ring_count=12,
        matrix=_tr(0.0, -0.275, 1.535) @ _rx(16.0) @ Matrix.Diagonal((0.060, 0.072, 0.068, 1.0)),
        mat_idx=M_SKIN,
    )
    bm_add_box(
        bm, (0.068, 0.070, 0.105),
        matrix=_tr(0.0, -0.252, 1.575) @ _rx(-12.0), bevel=0.024, mat_idx=M_SKIN,
    )

    # --- Stylized Ears ---
    for side in (-1, 1):
        m_ear = _tr(side * 0.255, -0.03, 1.555) @ _em(0.0, side * 12.0, side * -12.0)
        bm_add_box(bm, (0.058, 0.086, 0.125), matrix=m_ear, bevel=0.024, mat_idx=M_SKIN)
        bm_add_sphere(bm, 0.025, segments=10, ring_count=8,
                      matrix=m_ear @ _tr(side * 0.015, -0.014, 0.0), mat_idx=M_LEATHER)

    # --- Fierce Intense Comic Eyes: Bold Dark Sockets + Glowing Fiery-Orange Irises! ---
    for side in (-1, 1):
        ex = side * 0.095
        ey = -0.238
        ez = 1.585
        m_eye = _tr(ex, ey, ez) @ _em(88.0, 0.0, side * -14.0)
        # Bold dark comic eye socket rim
        bm_add_cylinder(
            bm, radius_bottom=0.066, radius_top=0.064, depth=0.044, segments=22,
            matrix=m_eye @ Matrix.Diagonal((0.92, 1.15, 1.0, 1.0)), mat_idx=M_EYE_DK, bevel_ends=0.008,
        )
        # Bright glowing fiery-orange iris
        bm_add_dome(
            bm, radius=0.046, height=0.020, segments=20, rings=6,
            matrix=m_eye @ _tr(0.0, 0.0, 0.019) @ Matrix.Diagonal((0.92, 1.08, 1.0, 1.0)),
            mat_idx=M_EYE_OR,
        )
        # Sharp dark pupil
        bm_add_dome(
            bm, radius=0.018, height=0.011, segments=14, rings=4,
            matrix=m_eye @ _tr(0.0, 0.0, 0.035), mat_idx=M_EYE_DK,
        )
        # Crisp white specular catchlight
        bm_add_sphere(
            bm, 0.0075, segments=8, ring_count=6,
            matrix=m_eye @ _tr(-0.016, 0.016, 0.040), mat_idx=M_TEETH,
        )

    # --- Thick Fiercely Furrowed Angular Orange Eyebrows! ---
    for side in (-1, 1):
        m_brow = _tr(side * 0.112, -0.258, 1.660) @ _em(12.0, side * -28.0, side * -16.0)
        bm_add_box(bm, (0.160, 0.072, 0.056), matrix=m_brow, bevel=0.014, mat_idx=M_ORANGE)
        bm_add_box(
            bm, (0.072, 0.054, 0.042),
            matrix=m_brow @ _tr(side * 0.082, 0.015, 0.014) @ _rz(side * -18.0),
            bevel=0.012, mat_idx=M_ORANGE,
        )

    # --- Wide Fierce Battle Grin (100% visible above the beard & below the mustache!) ---
    bm_add_box(
        bm, (0.165, 0.068, 0.075),
        matrix=_tr(0.0, -0.236, 1.448) @ _rx(6.0), bevel=0.020, mat_idx=M_EYE_DK,
    )
    bm_add_curved_armor_plate(
        bm, radius_x=0.098, radius_y=0.076, height=0.036,
        arc_start_deg=-148, arc_end_deg=-32, thickness=0.020,
        seg_arc=10, seg_z=2,
        matrix=_tr(0.0, -0.200, 1.464), mat_idx=M_TEETH,
    )
    bm_add_curved_armor_plate(
        bm, radius_x=0.080, radius_y=0.066, height=0.020,
        arc_start_deg=-140, arc_end_deg=-40, thickness=0.018,
        seg_arc=8, seg_z=2,
        matrix=_tr(0.0, -0.202, 1.422), mat_idx=M_TEETH,
    )

    # --- Swept-Back Fiery-Orange Hair Cap with Sharp Widow's Peak! ---
    bm_add_dome(
        bm, radius=0.270, height=0.238, segments=28, rings=10,
        matrix=_tr(0.0, 0.002, 1.622) @ _rx(-18.0) @ Matrix.Diagonal((1.02, 1.08, 1.0, 1.0)),
        mat_idx=M_ORANGE,
    )
    bm_add_sphere(
        bm, radius=1.0, segments=24, ring_count=16,
        matrix=_tr(0.0, 0.042, 1.595) @ Matrix.Diagonal((0.260, 0.235, 0.245, 1.0)),
        mat_idx=M_ORANGE,
    )
    # Iconic sharp center widow's-peak V dipping onto forehead
    bm_add_box(
        bm, (0.082, 0.070, 0.095),
        matrix=_tr(0.0, -0.228, 1.725) @ _em(24.0, 45.0, 0.0),
        bevel=0.018, mat_idx=M_ORANGE,
    )
    # Side temple hair flares flanking forehead above ears
    for side in (-1, 1):
        bm_add_box(
            bm, (0.090, 0.148, 0.140),
            matrix=_tr(side * 0.232, -0.080, 1.665) @ _em(0.0, side * -14.0, side * -18.0),
            bevel=0.025, mat_idx=M_ORANGE,
        )

    # Dark hair-tie band at crown
    bm_add_torus(
        bm, major_radius=0.078, minor_radius=0.025, major_seg=18, minor_seg=8,
        matrix=_tr(0.0, 0.03, 1.835) @ _em(-12.0, 16.0, 0.0), mat_idx=M_LEATHER_DK,
    )

    return create_object_from_bmesh("Dwarf_Head", bm, ml, col)


# ---------------------------------------------------------------------------
# 4. FLAMING ORANGE-AND-YELLOW TOPKNOT PONYTAIL
# ---------------------------------------------------------------------------
def build_topknot(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    # Graceful S-curved fiery comic topknot curling upward & right (+X)
    main_flame = [
        ((0.00, 0.03, 1.835), 0.072),
        ((0.05, 0.04, 1.93), 0.132),
        ((0.12, 0.06, 2.04), 0.142),
        ((0.23, 0.08, 2.11), 0.105),
        ((0.35, 0.09, 2.12), 0.064),
        ((0.46, 0.10, 2.18), 0.032),
        ((0.54, 0.11, 2.25), 0.007),
    ]
    _bm_add_tapered_strand(bm, main_flame, segments=14, mat_idx=M_ORANGE, scale_xy=(1.05, 0.68))

    tongue_top = [
        ((0.05, 0.03, 1.93), 0.080),
        ((0.02, 0.04, 2.08), 0.076),
        ((0.07, 0.05, 2.22), 0.046),
        ((0.16, 0.06, 2.30), 0.009),
    ]
    _bm_add_tapered_strand(bm, tongue_top, segments=12, mat_idx=M_ORANGE, scale_xy=(0.95, 0.65))

    tongue_low = [
        ((0.16, 0.06, 2.01), 0.064),
        ((0.26, 0.07, 1.99), 0.046),
        ((0.36, 0.08, 2.01), 0.024),
        ((0.43, 0.09, 2.06), 0.007),
    ]
    _bm_add_tapered_strand(bm, tongue_low, segments=10, mat_idx=M_ORANGE, scale_xy=(0.90, 0.62))

    # Luminous Golden-Yellow Inner Flame Core!
    yellow_core = [
        ((0.03, -0.022, 1.885), 0.056),
        ((0.09, -0.026, 1.975), 0.088),
        ((0.17, -0.014, 2.04), 0.074),
        ((0.26, 0.002, 2.08), 0.038),
        ((0.33, 0.022, 2.11), 0.009),
    ]
    _bm_add_tapered_strand(bm, yellow_core, segments=12, mat_idx=M_YELLOW, scale_xy=(0.95, 0.58))

    yellow_flick = [
        ((0.08, -0.025, 1.98), 0.046),
        ((0.08, -0.02, 2.10), 0.030),
        ((0.12, -0.01, 2.18), 0.008),
    ]
    _bm_add_tapered_strand(bm, yellow_flick, segments=10, mat_idx=M_YELLOW, scale_xy=(0.85, 0.56))

    return create_object_from_bmesh("Dwarf_Topknot", bm, ml, col, smooth_angle=60.0)


# ---------------------------------------------------------------------------
# 5. SCULPTED FLAME-SHAPED BEARD & HANDLEBAR MUSTACHE (LEAVES FACE/GRIN 100% CLEAR!)
# ---------------------------------------------------------------------------
def build_beard(mats, col):
    bm = bmesh.new()
    ml = _mat_list(mats)

    # --- Bold Sweeping Handlebar Mustache right below the nose & arching around grin ---
    for side in (-1, 1):
        stache = [
            ((side * 0.015, -0.272, 1.495), 0.030),
            ((side * 0.078, -0.276, 1.488), 0.036),
            ((side * 0.150, -0.258, 1.462), 0.030),
            ((side * 0.215, -0.228, 1.425), 0.010),
        ]
        _bm_add_tapered_strand(bm, stache, segments=10, mat_idx=M_ORANGE, scale_xy=(1.0, 0.72))

    # --- Sleek Sculpted Full Comic Flame-Beard hugging chest cleanly BELOW the grin ---
    # Smooth multi-point spade profile (16 points) + flowing sculpted locks
    beard_pts = [
        (-0.23, 0.02),
        (-0.27, -0.06),
        (-0.29, -0.16),
        (-0.25, -0.27),
        (-0.17, -0.37),
        (-0.07, -0.44),
        (0.07, -0.44),
        (0.17, -0.37),
        (0.25, -0.27),
        (0.29, -0.16),
        (0.27, -0.06),
        (0.23, 0.02),
        (0.14, 0.03),
        (0.00, -0.025),  # Dip right beneath white grin so teeth shine cleanly!
        (-0.14, 0.03),
    ]
    m_beard = _tr(0.0, -0.255, 1.385) @ _rx(101.0)
    _bm_add_extruded_polygon(
        bm, beard_pts, depth=0.10, curve_z=0.055,
        matrix=m_beard, mat_idx=M_ORANGE, bevel=0.032,
    )

    for sx, r_top, r_mid, z_off in (
        (0.0, 0.088, 0.118, 1.345),
        (-0.125, 0.082, 0.102, 1.385),
        (0.125, 0.082, 0.102, 1.385),
    ):
        lock = [
            ((sx, -0.245, z_off), r_top),
            ((sx * 1.15, -0.305, 1.21), r_mid),
            ((sx * 0.72, -0.325, 1.07), r_mid * 0.72),
            ((sx * 0.25, -0.320, 0.945), 0.042),
        ]
        _bm_add_tapered_strand(bm, lock, segments=12, mat_idx=M_ORANGE, scale_xy=(1.15, 0.56))

    # Crisp outward-flaring cheek beard spikes below the ears (exact comic silhouette!)
    for side in (-1, 1):
        cheek_spike = [
            ((side * 0.21, -0.17, 1.47), 0.050),
            ((side * 0.30, -0.19, 1.445), 0.038),
            ((side * 0.37, -0.205, 1.42), 0.009),
        ]
        _bm_add_tapered_strand(bm, cheek_spike, segments=10, mat_idx=M_ORANGE, scale_xy=(0.95, 0.65))

        mid_spike = [
            ((side * 0.23, -0.25, 1.27), 0.046),
            ((side * 0.31, -0.275, 1.22), 0.032),
            ((side * 0.36, -0.285, 1.18), 0.008),
        ]
        _bm_add_tapered_strand(bm, mid_spike, segments=10, mat_idx=M_ORANGE, scale_xy=(0.90, 0.62))

    # Dark beard-tie band + rounded lower tuft right above the diamond belt buckle!
    bm_add_torus(
        bm, major_radius=0.064, minor_radius=0.021, major_seg=18, minor_seg=8,
        matrix=_tr(0.0, -0.335, 0.935) @ _rx(12.0), mat_idx=M_LEATHER_DK,
    )
    tuft = [
        ((0.0, -0.335, 0.925), 0.048),
        ((0.0, -0.342, 0.870), 0.082),
        ((0.0, -0.330, 0.822), 0.052),
        ((0.0, -0.316, 0.794), 0.012),
    ]
    _bm_add_tapered_strand(bm, tuft, segments=12, mat_idx=M_ORANGE, scale_xy=(1.15, 0.72))

    return create_object_from_bmesh("Dwarf_Beard", bm, ml, col, smooth_angle=55.0)


# ---------------------------------------------------------------------------
# 6. PELVIS, LEATHER BELT, DIAMOND BUCKLE & 3 FLARED QUILTED TASSET FLAPS
# ---------------------------------------------------------------------------
def build_pelvis_and_tassets(mats, col):
    ml = _mat_list(mats)

    bm_p = bmesh.new()
    bm_add_box(
        bm_p, (0.62, 0.42, 0.24),
        matrix=_tr(0.0, 0.01, 0.70), bevel=0.045, mat_idx=M_STEEL_DK,
    )
    bm_add_torus(
        bm_p, major_radius=0.365, minor_radius=0.048, major_seg=32, minor_seg=10,
        matrix=_tr(0.0, 0.01, 0.79) @ Matrix.Diagonal((1.06, 0.88, 1.15, 1.0)),
        mat_idx=M_LEATHER,
    )
    m_buck = _tr(0.0, -0.345, 0.79) @ _ry(45.0)
    bm_add_box(bm_p, (0.118, 0.046, 0.118), matrix=m_buck, bevel=0.012, mat_idx=M_STEEL)
    bm_add_box(bm_p, (0.062, 0.056, 0.062), matrix=m_buck, bevel=0.008, mat_idx=M_STEEL_DK)

    pelvis_obj = create_object_from_bmesh("Dwarf_Pelvis", bm_p, ml, col)

    def _build_tasset_flap(name, width_top, width_bot, height, matrix):
        bm_t = bmesh.new()
        hw_t = width_top * 0.5
        hw_b = width_bot * 0.5
        pts = [(-hw_t, 0.0), (hw_t, 0.0), (hw_b, -height), (-hw_b, -height)]
        _bm_add_extruded_polygon(bm_t, pts, depth=0.042, curve_z=0.018, matrix=matrix, mat_idx=M_LEATHER, bevel=0.007)
        trim_pts = [
            (-hw_b * 1.02, -height + 0.052),
            (hw_b * 1.02, -height + 0.052),
            (hw_b * 1.02, -height - 0.008),
            (-hw_b * 1.02, -height - 0.008),
        ]
        _bm_add_extruded_polygon(bm_t, trim_pts, depth=0.052, curve_z=0.018, matrix=matrix, mat_idx=M_STEEL_DK, bevel=0.005)
        for ix in (-0.33, 0.33):
            sx = ix * (width_top + width_bot) * 0.5
            bm_add_box(bm_t, (0.016, height * 0.80, 0.054),
                       matrix=matrix @ _tr(sx, -height * 0.44, 0.006), bevel=0.003, mat_idx=M_LEATHER_DK)
        for iz in (0.28, 0.58):
            w_here = width_top * (1.0 - iz) + width_bot * iz
            bm_add_box(bm_t, (w_here * 0.96, 0.016, 0.054),
                       matrix=matrix @ _tr(0.0, -height * iz, 0.006), bevel=0.003, mat_idx=M_LEATHER_DK)
        return create_object_from_bmesh(name, bm_t, ml, col)

    # Front center trapezoidal quilted flap (hinged cleanly outside front belt edge)
    tasset_f = _build_tasset_flap(
        "Dwarf_Tasset_F",
        width_top=0.25, width_bot=0.31, height=0.29,
        matrix=_tr(0.0, -0.355, 0.77) @ _rx(108.0),
    )
    # Left & Right boldly flared side hip tasset flaps positioned cleanly OUTSIDE the outer thigh radius!
    tasset_l = _build_tasset_flap(
        "Dwarf_Tasset_L",
        width_top=0.26, width_bot=0.34, height=0.28,
        matrix=_tr(0.39, -0.10, 0.77) @ _rz(62.0) @ _rx(122.0),
    )
    tasset_r = _build_tasset_flap(
        "Dwarf_Tasset_R",
        width_top=0.26, width_bot=0.34, height=0.28,
        matrix=_tr(-0.39, -0.10, 0.77) @ _rz(-62.0) @ _rx(122.0),
    )
    # Rear quilted skirt flap (now hinged on its own Tasset.B bone so rear leg kicks push it back cleanly!)
    tasset_b = _build_tasset_flap(
        "Dwarf_Tasset_B",
        width_top=0.36, width_bot=0.42, height=0.27,
        matrix=_tr(0.0, 0.335, 0.77) @ _rz(180.0) @ _rx(110.0),
    )
    return pelvis_obj, tasset_f, tasset_l, tasset_r, tasset_b


# ---------------------------------------------------------------------------
# 7. ARMS, WARM PEACH HANDS, WARHAMMER & PROPERLY FACING OUTWARD HEATER SHIELD!
# ---------------------------------------------------------------------------
def build_arm(side, mats, col):
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    bm_ua = bmesh.new()
    bm_add_sphere(bm_ua, 0.145, segments=16, ring_count=12,
                  matrix=_tr(side * 0.48, 0.01, 1.18), mat_idx=M_STEEL_DK)
    bm_add_cylinder(
        bm_ua, radius_bottom=0.118, radius_top=0.132, depth=0.32, segments=18,
        matrix=_tr(side * 0.54, 0.01, 1.03) @ _ry(side * 10.0), mat_idx=M_LEATHER_DK, bevel_ends=0.01,
    )
    bm_add_cylinder(
        bm_ua, radius_bottom=0.128, radius_top=0.134, depth=0.12, segments=18,
        matrix=_tr(side * 0.54, 0.01, 1.02) @ _ry(side * 10.0), mat_idx=M_STEEL, bevel_ends=0.01,
    )
    upper_arm_obj = create_object_from_bmesh(f"Dwarf_UpperArm_{label}", bm_ua, ml, col)

    bm_fa = bmesh.new()
    bm_add_sphere(bm_fa, 0.125, segments=16, ring_count=12,
                  matrix=_tr(side * 0.58, 0.02, 0.88), mat_idx=M_STEEL_DK)
    bm_add_cylinder(
        bm_fa, radius_bottom=0.122, radius_top=0.142, depth=0.30, segments=20,
        matrix=_tr(side * 0.60, 0.0, 0.73) @ _rx(4.0), mat_idx=M_STEEL, bevel_ends=0.014,
    )
    bm_add_torus(bm_fa, 0.138, 0.018, major_seg=20, minor_seg=8,
                 matrix=_tr(side * 0.595, 0.01, 0.84), mat_idx=M_STEEL_DK)
    bm_add_torus(bm_fa, 0.126, 0.018, major_seg=20, minor_seg=8,
                 matrix=_tr(side * 0.605, -0.01, 0.61), mat_idx=M_LEATHER_DK)
    forearm_obj = create_object_from_bmesh(f"Dwarf_Forearm_{label}", bm_fa, ml, col)

    # Chunky stylized dwarf hand with warm peach fingers & chestnut fingerless glove!
    bm_h = bmesh.new()
    hx, hy, hz = side * 0.61, -0.02, 0.56
    bm_add_box(
        bm_h, (0.145, 0.165, 0.130),
        matrix=_tr(hx, hy, hz - 0.042), bevel=0.032, mat_idx=M_LEATHER,
    )
    # Chunky rounded warm peach fingers snugly curled around handle
    for fi in range(4):
        fy = hy - 0.056 + fi * 0.037
        bm_add_box(
            bm_h, (0.105, 0.040, 0.078),
            matrix=_tr(hx + side * 0.042, fy, hz - 0.118) @ _ry(side * -12.0),
            bevel=0.016, mat_idx=M_SKIN,
        )
        bm_add_box(
            bm_h, (0.092, 0.038, 0.052),
            matrix=_tr(hx - side * 0.020, fy, hz - 0.142) @ _ry(side * 12.0),
            bevel=0.014, mat_idx=M_SKIN,
        )
    bm_add_box(
        bm_h, (0.072, 0.082, 0.078),
        matrix=_tr(hx - side * 0.060, hy - 0.076, hz - 0.090) @ _em(16.0, side * 16.0, 0.0),
        bevel=0.022, mat_idx=M_SKIN,
    )
    hand_obj = create_object_from_bmesh(f"Dwarf_Hand_{label}", bm_h, ml, col)

    return upper_arm_obj, forearm_obj, hand_obj


def build_warhammer(mats, col):
    """Chunky steel-and-oak Dwarf Warhammer seated solidly inside Hand.R."""
    bm = bmesh.new()
    ml = _mat_list(mats)

    gx, gy, gz = -0.61, -0.02, 0.44
    m_haft = _tr(gx, gy, gz) @ _rx(90.0)

    bm_add_cylinder(
        bm, radius_bottom=0.034, radius_top=0.038, depth=0.96, segments=16,
        matrix=m_haft @ _tr(0, 0, 0.24), mat_idx=M_WOOD, bevel_ends=0.006,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.042, radius_top=0.042, depth=0.26, segments=16,
        matrix=m_haft @ _tr(0, 0, -0.02), mat_idx=M_LEATHER_DK, bevel_ends=0.006,
    )
    for zi in range(5):
        bm_add_torus(bm, 0.043, 0.006, major_seg=16, minor_seg=6,
                     matrix=m_haft @ _tr(0, 0, -0.11 + zi * 0.048), mat_idx=M_LEATHER)

    bm_add_cylinder(
        bm, radius_bottom=0.056, radius_top=0.046, depth=0.085, segments=14,
        matrix=m_haft @ _tr(0, 0, -0.25), mat_idx=M_STEEL, bevel_ends=0.012,
    )
    bm_add_cylinder(
        bm, radius_bottom=0.048, radius_top=0.056, depth=0.085, segments=16,
        matrix=m_haft @ _tr(0, 0, 0.52), mat_idx=M_STEEL_DK, bevel_ends=0.008,
    )

    # Massive cylindrical steel warhammer head perpendicular to haft
    m_head = m_haft @ _tr(0, 0, 0.70) @ _rx(90.0)
    bm_add_cylinder(
        bm, radius_bottom=0.165, radius_top=0.165, depth=0.42, segments=24,
        matrix=m_head, mat_idx=M_STEEL_DK, bevel_ends=0.016,
    )
    for end_s in (-1, 1):
        bm_add_cylinder(
            bm, radius_bottom=0.186, radius_top=0.176, depth=0.082, segments=24,
            matrix=m_head @ _tr(0, 0, end_s * 0.195), mat_idx=M_STEEL, bevel_ends=0.016,
        )
        bm_add_cylinder(
            bm, radius_bottom=0.145, radius_top=0.132, depth=0.036, segments=18,
            matrix=m_head @ _tr(0, 0, end_s * 0.242), mat_idx=M_STEEL, bevel_ends=0.010,
        )
    # Sharp top conical steel spike (exact comic detail!)
    bm_add_cylinder(
        bm, radius_bottom=0.038, radius_top=0.004, depth=0.12, segments=12,
        matrix=m_haft @ _tr(0, 0, 0.90), mat_idx=M_STEEL,
    )
    # Battle notch accent on striking cap
    bm_add_box(
        bm, (0.048, 0.055, 0.042),
        matrix=m_head @ _tr(0.135, 0.0, 0.235) @ _rz(22.0), bevel=0.005, mat_idx=M_STEEL_DK,
    )

    return create_object_from_bmesh("Dwarf_Warhammer", bm, ml, col)


def build_heater_shield(mats, col):
    """Build the iconic steel-rimmed wooden Heater Shield strapped SNUGLY parallel to Forearm.L!

    Mounted flush along the outer side of Forearm.L with a fitted leather arm-loop around the
    steel bracer and a compact rear grip handle seated squarely inside Hand.L's curled fingers —
    zero floating stilts, zero hand clipping!
    """
    bm = bmesh.new()
    ml = _mat_list(mats)

    # Forearm.L runs from (0.58, 0.02, 0.88) -> (0.61, -0.02, 0.58), radius ~0.13 (outer surface at X=+0.74).
    # Hand.L fist sits at (0.61, -0.02, 0.48), outer knuckles at X=+0.71, finger curl hollow at (0.61, -0.02, 0.45).
    # Mount the shield plane PARALLEL to Forearm.L (strictly vertical `_rx(90°)`!) with outward normal facing
    # outward-left & slightly forward (`_rz(78°)`), back face flush right against the outer forearm bracer!
    # In-plane rotation `_rz(-14°)` angles the pointed shield tip cleanly downward when the elbow bends!
    m_sh = _tr(0.79, -0.04, 0.62) @ _rz(78.0) @ _rx(90.0) @ _rz(-14.0)

    outer_pts = [
        (-0.27, 0.34),
        (0.0, 0.36),
        (0.27, 0.34),
        (0.29, 0.14),
        (0.25, -0.09),
        (0.15, -0.26),
        (0.0, -0.40),
        (-0.15, -0.26),
        (-0.25, -0.09),
        (-0.29, 0.14),
    ]
    inner_pts = [(x * 0.80, y * 0.82) for x, y in outer_pts]

    # Thick convex bevelled polished steel outer shield body & rim (back face at local Z = -0.032)
    _bm_add_extruded_polygon(bm, outer_pts, depth=0.064, curve_z=0.064, matrix=m_sh, mat_idx=M_STEEL, bevel=0.012)

    # Recessed warm oak wooden plank inlay sitting cleanly on the OUTWARD (+Z) face
    _bm_add_extruded_polygon(
        bm, inner_pts, depth=0.034, curve_z=0.058,
        matrix=m_sh @ _tr(0, 0, 0.024), mat_idx=M_WOOD, bevel=0.004,
    )

    # 3 continuous flush dark oak plank seam lines embedded cleanly into the convex wooden face (zero floating gap!)
    max_r = 0.40
    for px, y_top, y_bot in ((-0.10, 0.22, -0.13), (0.0, 0.24, -0.25), (0.10, 0.22, -0.13)):
        seam_pts = []
        steps = 8
        for i in range(steps + 1):
            t = i / steps
            py = y_top * (1.0 - t) + y_bot * t
            rn = min(1.0, math.hypot(px, py) / max_r)
            # Wood front surface is at 0.024 + 0.017 + 0.058*(1-rn^2) = 0.041 + ...
            pz = 0.041 + 0.058 * (1.0 - rn * rn)
            seam_pts.append((Vector((px, py, pz)), 0.0055))
        _bm_add_tapered_strand(bm, seam_pts, segments=6, mat_idx=M_LEATHER_DK, scale_xy=(0.95, 0.38), matrix=m_sh)

    # Rim rivets around front steel frame
    for rx, ry in ((-0.23, 0.28), (0.23, 0.28), (-0.25, 0.06), (0.25, 0.06), (-0.18, -0.16), (0.18, -0.16), (0.0, -0.34)):
        r_norm = math.hypot(rx, ry) / 0.40
        bz = 0.032 + 0.064 * max(0.0, 1.0 - r_norm * r_norm)
        bm_add_sphere(bm, 0.013, segments=8, ring_count=6,
                      matrix=m_sh @ _tr(rx, ry, bz), mat_idx=M_STEEL_DK)

    # --- SNUG REALISTIC SHIELD MOUNTING (FITTED FOREARM STRAP + COMPACT FIST GRIP HANDLE!) ---
    # 1. Fitted dark leather arm-loop (enarme) wrapping tightly around Forearm.L bracer & anchoring to shield back!
    bm_add_torus(
        bm, major_radius=0.140, minor_radius=0.022, major_seg=22, minor_seg=8,
        matrix=_tr(0.60, 0.0, 0.72) @ _rx(4.0), mat_idx=M_LEATHER_DK,
    )
    # Short leather anchor pad bridging outer bracer (X=0.73) directly onto shield back (X=0.76)
    bm_add_box(
        bm, (0.07, 0.10, 0.09),
        matrix=_tr(0.735, -0.01, 0.72), bevel=0.010, mat_idx=M_LEATHER_DK,
    )

    # 2. Compact vertical/horizontal handle bar seated DEAD-CENTER inside Hand.L's clenched palm hollow!
    # Hand.L fingers curl around (0.61, -0.02, 0.46) along Y axis!
    grip_center = Vector((0.61, -0.02, 0.455))
    bm_add_cylinder(
        bm, 0.026, 0.026, 0.17, segments=12,
        matrix=_tr(*grip_center) @ _rx(90.0), mat_idx=M_LEATHER_DK, bevel_ends=0.005,
    )
    # Two short horizontal steel U-brackets anchoring the grip bar straight into the back of the shield!
    for dy in (-0.072, 0.072):
        p_grip = Vector((0.61, -0.02 + dy, 0.455))
        p_back = Vector((0.76, -0.02 + dy, 0.455))
        mid = (p_grip + p_back) * 0.5
        span = (p_back - p_grip).length
        bm_add_box(
            bm, (span, 0.024, 0.028),
            matrix=_tr(*mid), bevel=0.005, mat_idx=M_STEEL_DK,
        )

    return create_object_from_bmesh("Dwarf_Shield", bm, ml, col)


# ---------------------------------------------------------------------------
# 8. LEGS: STEEL-ARMORED THIGHS, KNEES, GREAVES & STURDY BROWN LEATHER BOOTS
# ---------------------------------------------------------------------------
def build_leg(side, mats, col):
    ml = _mat_list(mats)
    label = "L" if side > 0 else "R"

    bm_t = bmesh.new()
    tx = side * 0.24
    bm_add_sphere(bm_t, 0.145, segments=16, ring_count=12,
                  matrix=_tr(tx, 0.0, 0.66), mat_idx=M_STEEL_DK)
    bm_add_cylinder(
        bm_t, radius_bottom=0.132, radius_top=0.155, depth=0.28, segments=18,
        matrix=_tr(tx, -0.01, 0.54) @ _rx(5.0), mat_idx=M_STEEL, bevel_ends=0.014,
    )
    thigh_obj = create_object_from_bmesh(f"Dwarf_Thigh_{label}", bm_t, ml, col)

    bm_s = bmesh.new()
    kx = side * 0.25
    bm_add_sphere(bm_s, 0.125, segments=18, ring_count=12,
                  matrix=_tr(kx, -0.04, 0.42), mat_idx=M_STEEL)
    bm_add_dome(
        bm_s, radius=0.112, height=0.068, segments=18, rings=6,
        matrix=_tr(kx, -0.11, 0.42) @ _rx(90.0), mat_idx=M_STEEL,
    )
    bm_add_torus(bm_s, 0.112, 0.014, major_seg=18, minor_seg=8,
                 matrix=_tr(kx, -0.10, 0.42) @ _rx(90.0), mat_idx=M_STEEL_DK)
    bm_add_cylinder(
        bm_s, radius_bottom=0.125, radius_top=0.138, depth=0.28, segments=18,
        matrix=_tr(kx, -0.01, 0.29) @ _rx(-4.0), mat_idx=M_STEEL, bevel_ends=0.014,
    )
    bm_add_torus(bm_s, 0.130, 0.016, major_seg=18, minor_seg=8,
                 matrix=_tr(kx, -0.01, 0.18), mat_idx=M_STEEL_DK)
    shin_obj = create_object_from_bmesh(f"Dwarf_Shin_{label}", bm_s, ml, col)

    # Sturdy chunky dark-chestnut dwarf leather boot!
    bm_f = bmesh.new()
    fx = side * 0.25
    bm_add_box(
        bm_f, (0.25, 0.39, 0.056),
        matrix=_tr(fx, -0.068, 0.028), bevel=0.014, mat_idx=M_LEATHER_DK,
    )
    bm_add_box(
        bm_f, (0.23, 0.27, 0.125),
        matrix=_tr(fx, -0.02, 0.105), bevel=0.036, mat_idx=M_LEATHER,
    )
    bm_add_dome(
        bm_f, radius=0.132, height=0.135, segments=22, rings=8,
        matrix=_tr(fx, -0.135, 0.045) @ Matrix.Diagonal((0.92, 1.16, 1.0, 1.0)),
        mat_idx=M_LEATHER,
    )
    bm_add_cylinder(
        bm_f, 0.124, 0.126, 0.058, segments=18,
        matrix=_tr(fx, 0.005, 0.158), mat_idx=M_LEATHER_DK, bevel_ends=0.008,
    )
    foot_obj = create_object_from_bmesh(f"Dwarf_Foot_{label}", bm_f, ml, col)

    return thigh_obj, shin_obj, foot_obj


# ---------------------------------------------------------------------------
# MASTER BUILDER
# ---------------------------------------------------------------------------
def build_all_dwarf_parts(mats, char_col):
    bone_parts = {}

    bone_parts["Spine"] = [build_torso(mats, char_col)]
    bone_parts["Head"] = [build_head(mats, char_col)]
    bone_parts["Topknot"] = [build_topknot(mats, char_col)]
    bone_parts["Beard"] = [build_beard(mats, char_col)]

    pelvis, tas_f, tas_l, tas_r, tas_b = build_pelvis_and_tassets(mats, char_col)
    bone_parts["Pelvis"] = [pelvis]
    bone_parts["Tasset.F"] = [tas_f]
    bone_parts["Tasset.L"] = [tas_l]
    bone_parts["Tasset.R"] = [tas_r]
    bone_parts["Tasset.B"] = [tas_b]

    for side, label in ((1, "L"), (-1, "R")):
        bone_parts[f"Pauldron.{label}"] = [build_pauldron(side, mats, char_col)]
        ua, fa, hand = build_arm(side, mats, char_col)
        bone_parts[f"UpperArm.{label}"] = [ua]
        bone_parts[f"Forearm.{label}"] = [fa]
        bone_parts[f"Hand.{label}"] = [hand]

        th, sh, ft = build_leg(side, mats, char_col)
        bone_parts[f"Thigh.{label}"] = [th]
        bone_parts[f"Shin.{label}"] = [sh]
        bone_parts[f"Foot.{label}"] = [ft]

    bone_parts["Hand.R"].append(build_warhammer(mats, char_col))
    bone_parts["Forearm.L"].append(build_heater_shield(mats, char_col))

    return bone_parts
