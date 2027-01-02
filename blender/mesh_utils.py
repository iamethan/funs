"""Hard-surface bmesh geometry utilities for the Steampunk Boiler Mech."""

import math
import bpy
import bmesh
from mathutils import Matrix, Vector, Euler


def set_smooth_with_edges(mesh, angle_deg=35.0):
    """Apply smooth shading with sharp edges where face dihedral exceeds angle_deg."""
    bm = bmesh.new()
    bm.from_mesh(mesh)
    angle_rad = math.radians(angle_deg)
    for f in bm.faces:
        f.smooth = True
    for e in bm.edges:
        if len(e.link_faces) == 2:
            ang = e.calc_face_angle(0.0)
            e.smooth = ang <= angle_rad
        else:
            e.smooth = False
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()


def add_weighted_normal_or_bevel(obj, bevel_width=0.0, segments=2):
    """Optionally add a subtle bevel modifier for crisp metallic edge highlights."""
    if bevel_width > 0.0:
        mod = obj.modifiers.new(name="Bevel", type="BEVEL")
        mod.width = bevel_width
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(32.0)
        mod.harden_normals = False


def create_object_from_bmesh(name, bm, material=None, collection=None,
                             location=(0, 0, 0), rotation=(0, 0, 0),
                             smooth_angle=35.0):
    """Finalize a bmesh into a Blender Mesh Object."""
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    set_smooth_with_edges(mesh, angle_deg=smooth_angle)

    obj = bpy.data.objects.new(name, mesh)
    obj.location = Vector(location)
    obj.rotation_euler = Euler(rotation, "XYZ")
    if material is not None:
        if isinstance(material, (list, tuple)):
            for m in material:
                obj.data.materials.append(m)
        else:
            obj.data.materials.append(material)

    if collection is not None:
        collection.objects.link(obj)
    else:
        bpy.context.scene.collection.objects.link(obj)
    return obj


def bm_add_cylinder(bm, radius_bottom, radius_top, depth, segments=24,
                    matrix=Matrix.Identity(4), cap_ends=True, mat_idx=0,
                    bevel_ends=0.0):
    """Add a tapered or straight cylinder transformed by matrix."""
    ret = bmesh.ops.create_cone(
        bm,
        cap_ends=cap_ends,
        cap_tris=False,
        segments=segments,
        radius1=radius_bottom,
        radius2=radius_top,
        depth=depth,
        matrix=matrix,
    )
    verts = ret["verts"]
    vert_set = set(verts)
    faces = [f for f in bm.faces if all(v in vert_set for v in f.verts)]
    for f in faces:
        f.material_index = mat_idx

    if bevel_ends > 0.0 and cap_ends:
        # Find circular cap rim edges
        cap_faces = [f for f in faces if len(f.verts) == segments]
        rim_edges = list({e for f in cap_faces for e in f.edges})
        if rim_edges:
            bev = bmesh.ops.bevel(
                bm,
                geom=rim_edges,
                offset=bevel_ends,
                offset_type="OFFSET",
                segments=2,
                profile=0.5,
                affect="EDGES",
                clamp_overlap=True,
                material=mat_idx,
            )
            for f in bev.get("faces", []):
                f.material_index = mat_idx
    return verts


def bm_add_sphere(bm, radius, segments=24, ring_count=16,
                  matrix=Matrix.Identity(4), mat_idx=0):
    """Add a UV sphere transformed by matrix."""
    ret = bmesh.ops.create_uvsphere(
        bm,
        u_segments=segments,
        v_segments=ring_count,
        radius=radius,
        matrix=matrix,
    )
    vert_set = set(ret["verts"])
    for f in bm.faces:
        if all(v in vert_set for v in f.verts):
            f.material_index = mat_idx
    return ret["verts"]


def bm_add_box(bm, size_xyz, matrix=Matrix.Identity(4), bevel=0.0,
               bevel_segments=2, mat_idx=0):
    """Add a rectangular prism (optionally beveled) centered at origin then transformed."""
    sx, sy, sz = size_xyz
    scale_m = Matrix.Diagonal((sx, sy, sz, 1.0))
    ret = bmesh.ops.create_cube(bm, size=1.0, matrix=matrix @ scale_m)
    vert_set = set(ret["verts"])
    faces = [f for f in bm.faces if all(v in vert_set for v in f.verts)]
    for f in faces:
        f.material_index = mat_idx
    if bevel > 0.0:
        edges = list({e for f in faces for e in f.edges})
        bev = bmesh.ops.bevel(
            bm,
            geom=edges,
            offset=bevel,
            offset_type="OFFSET",
            segments=bevel_segments,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
            material=mat_idx,
        )
        for f in bev.get("faces", []):
            f.material_index = mat_idx
    return ret["verts"]


def bm_add_dome(bm, radius, height, segments=28, rings=10,
                matrix=Matrix.Identity(4), cap_bottom=True, mat_idx=0,
                thickness=0.0):
    """Add a smooth spherical/ellipsoidal dome facing +Z (base at z=0, apex at z=height)."""
    ring_verts = []
    for r_i in range(rings):
        phi = (r_i / rings) * (math.pi * 0.5)  # 0 at equator, pi/2 near pole
        rr = radius * math.cos(phi)
        zz = height * math.sin(phi)
        ring = []
        for s_i in range(segments):
            theta = (s_i / segments) * 2.0 * math.pi
            p = matrix @ Vector((rr * math.cos(theta), rr * math.sin(theta), zz))
            ring.append(bm.verts.new(p))
        ring_verts.append(ring)

    apex = bm.verts.new(matrix @ Vector((0.0, 0.0, height)))

    created_faces = []
    for r_i in range(rings - 1):
        r0 = ring_verts[r_i]
        r1 = ring_verts[r_i + 1]
        for s_i in range(segments):
            s_next = (s_i + 1) % segments
            f = bm.faces.new((r0[s_i], r0[s_next], r1[s_next], r1[s_i]))
            f.material_index = mat_idx
            created_faces.append(f)

    top_ring = ring_verts[-1]
    for s_i in range(segments):
        s_next = (s_i + 1) % segments
        f = bm.faces.new((top_ring[s_i], top_ring[s_next], apex))
        f.material_index = mat_idx
        created_faces.append(f)

    if cap_bottom and thickness <= 0.0:
        f = bm.faces.new(list(reversed(ring_verts[0])))
        f.material_index = mat_idx
        created_faces.append(f)
    elif thickness > 0.0:
        # Extrude shell inward
        inner_rings = []
        r_in = max(radius - thickness, 0.005)
        h_in = max(height - thickness, 0.005)
        for r_i in range(rings):
            phi = (r_i / rings) * (math.pi * 0.5)
            rr = r_in * math.cos(phi)
            zz = h_in * math.sin(phi)
            ring = []
            for s_i in range(segments):
                theta = (s_i / segments) * 2.0 * math.pi
                p = matrix @ Vector((rr * math.cos(theta), rr * math.sin(theta), zz))
                ring.append(bm.verts.new(p))
            inner_rings.append(ring)
        inner_apex = bm.verts.new(matrix @ Vector((0.0, 0.0, h_in)))

        for r_i in range(rings - 1):
            r0 = inner_rings[r_i]
            r1 = inner_rings[r_i + 1]
            for s_i in range(segments):
                s_next = (s_i + 1) % segments
                f = bm.faces.new((r0[s_next], r0[s_i], r1[s_i], r1[s_next]))
                f.material_index = mat_idx
        top_in = inner_rings[-1]
        for s_i in range(segments):
            s_next = (s_i + 1) % segments
            f = bm.faces.new((top_in[s_next], top_in[s_i], inner_apex))
            f.material_index = mat_idx
        # Connect bottom rim
        out0 = ring_verts[0]
        in0 = inner_rings[0]
        for s_i in range(segments):
            s_next = (s_i + 1) % segments
            f = bm.faces.new((out0[s_next], out0[s_i], in0[s_i], in0[s_next]))
            f.material_index = mat_idx


def bm_add_torus(bm, major_radius, minor_radius, major_seg=32, minor_seg=12,
                 matrix=Matrix.Identity(4), arc_angle=2.0 * math.pi, mat_idx=0):
    """Add a full or partial torus in the local XY plane."""
    closed = abs(arc_angle - 2.0 * math.pi) < 1e-4
    steps = major_seg if closed else major_seg + 1
    rings = []
    for i in range(steps):
        u = (i / major_seg) * arc_angle
        cu, su = math.cos(u), math.sin(u)
        ring = []
        for j in range(minor_seg):
            v = (j / minor_seg) * 2.0 * math.pi
            cv, sv = math.cos(v), math.sin(v)
            r = major_radius + minor_radius * cv
            p = matrix @ Vector((r * cu, r * su, minor_radius * sv))
            ring.append(bm.verts.new(p))
        rings.append(ring)

    ring_count = major_seg if closed else major_seg
    for i in range(ring_count):
        r0 = rings[i]
        r1 = rings[(i + 1) % len(rings)]
        for j in range(minor_seg):
            jn = (j + 1) % minor_seg
            f = bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
            f.material_index = mat_idx

    if not closed:
        f0 = bm.faces.new(list(reversed(rings[0])))
        f0.material_index = mat_idx
        f1 = bm.faces.new(rings[-1])
        f1.material_index = mat_idx


def bm_add_rivet_ring(bm, radius, count, rivet_radius=0.018, rivet_height=0.014,
                      matrix=Matrix.Identity(4), phase=0.0, mat_idx=1):
    """Place a ring of domed rivets in local XY plane pointing along +Z."""
    for i in range(count):
        theta = phase + (i / count) * 2.0 * math.pi
        pos = Vector((radius * math.cos(theta), radius * math.sin(theta), 0.0))
        m = matrix @ Matrix.Translation(pos)
        bm_add_dome(bm, rivet_radius, rivet_height, segments=10, rings=4,
                    matrix=m, cap_bottom=True, mat_idx=mat_idx)


def bm_add_cog_gear(bm, inner_radius, root_radius, tip_radius, thickness,
                    num_teeth=16, tooth_fill=0.48, tooth_taper=0.72,
                    matrix=Matrix.Identity(4), mat_idx=0, bevel=0.008):
    """Add a chunky steampunk toothed cog/gear ring in local XY plane centered at Z=0."""
    # Build 2D outer profile of gear teeth + circular inner hole, extruded along Z
    half_t = thickness * 0.5
    outer_pts = []
    step = (2.0 * math.pi) / num_teeth
    half_base = step * tooth_fill * 0.5
    half_tip = half_base * tooth_taper

    for i in range(num_teeth):
        center_a = i * step
        a0 = center_a - step * 0.5
        a1 = center_a - half_base
        a2 = center_a - half_tip
        a3 = center_a + half_tip
        a4 = center_a + half_base
        # Valley midpoint, tooth left base, tooth left tip, tooth right tip, tooth right base
        for ang, rad in (
            (a0, root_radius),
            (a1, root_radius),
            (a2, tip_radius),
            (a3, tip_radius),
            (a4, root_radius),
        ):
            outer_pts.append((rad * math.cos(ang), rad * math.sin(ang)))

    n_pts = len(outer_pts)
    # Match inner circle vertex count to outer_pts for clean quads!
    inner_pts = []
    for i in range(n_pts):
        # Compute angle of corresponding outer point so radial quads don't twist
        ox, oy = outer_pts[i]
        ang = math.atan2(oy, ox)
        inner_pts.append((inner_radius * math.cos(ang), inner_radius * math.sin(ang)))

    front_out = [bm.verts.new(matrix @ Vector((x, y, half_t))) for x, y in outer_pts]
    back_out = [bm.verts.new(matrix @ Vector((x, y, -half_t))) for x, y in outer_pts]
    front_in = [bm.verts.new(matrix @ Vector((x, y, half_t))) for x, y in inner_pts]
    back_in = [bm.verts.new(matrix @ Vector((x, y, -half_t))) for x, y in inner_pts]

    gear_faces = []
    for i in range(n_pts):
        j = (i + 1) % n_pts
        # Front face (+Z)
        gear_faces.append(bm.faces.new((front_in[i], front_out[i], front_out[j], front_in[j])))
        # Back face (-Z)
        gear_faces.append(bm.faces.new((back_in[j], back_out[j], back_out[i], back_in[i])))
        # Outer rim
        gear_faces.append(bm.faces.new((front_out[i], back_out[i], back_out[j], front_out[j])))
        # Inner bore
        gear_faces.append(bm.faces.new((back_in[i], front_in[i], front_in[j], back_in[j])))

    for f in gear_faces:
        f.material_index = mat_idx

    if bevel > 0.0:
        # Bevel front & back perimeter edges
        perim_edges = set()
        for i in range(n_pts):
            j = (i + 1) % n_pts
            for pair in (
                (front_out[i], front_out[j]),
                (back_out[i], back_out[j]),
                (front_in[i], front_in[j]),
                (back_in[i], back_in[j]),
            ):
                e = bm.edges.get(pair)
                if e:
                    perim_edges.add(e)
        if perim_edges:
            bev = bmesh.ops.bevel(
                bm,
                geom=list(perim_edges),
                offset=bevel,
                offset_type="OFFSET",
                segments=2,
                profile=0.5,
                affect="EDGES",
                clamp_overlap=True,
                material=mat_idx,
            )
            for f in bev.get("faces", []):
                f.material_index = mat_idx


def _catmull_rom(pts, samples_per_seg=8):
    """Evaluate a smooth Catmull-Rom spline through 3D Vector points."""
    vecs = [Vector(p) for p in pts]
    if len(vecs) < 2:
        return vecs
    # Pad endpoints
    ext = [vecs[0] + (vecs[0] - vecs[1])] + vecs + [vecs[-1] + (vecs[-1] - vecs[-2])]
    out = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = ext[i - 1], ext[i], ext[i + 1], ext[i + 2]
        n = samples_per_seg
        for s in range(n):
            t = s / n
            t2 = t * t
            t3 = t2 * t
            p = 0.5 * (
                (2.0 * p1)
                + (-p0 + p2) * t
                + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2
                + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3
            )
            out.append(p)
    out.append(vecs[-1])
    return out


def bm_add_tube(bm, control_points, radius, segments=14, samples_per_seg=8,
                corrugation_amp=0.0, corrugation_freq=18.0,
                cap_ends=True, mat_idx=0, matrix=Matrix.Identity(4)):
    """Sweep a circular or corrugated pipe/hose along control_points."""
    pts = _catmull_rom(control_points, samples_per_seg=samples_per_seg)
    if len(pts) < 2:
        return

    # Compute parallel-transport frames (Bishop frame) along polyline
    tangents = []
    for i in range(len(pts)):
        if i == 0:
            t = (pts[1] - pts[0]).normalized()
        elif i == len(pts) - 1:
            t = (pts[-1] - pts[-2]).normalized()
        else:
            t = (pts[i + 1] - pts[i - 1]).normalized()
        tangents.append(t)

    # Initial normal perpendicular to tangent[0]
    ref = Vector((0, 0, 1)) if abs(tangents[0].z) < 0.9 else Vector((1, 0, 0))
    normal = (ref - tangents[0] * ref.dot(tangents[0])).normalized()
    normals = [normal]
    for i in range(1, len(pts)):
        t_prev = tangents[i - 1]
        t_curr = tangents[i]
        axis = t_prev.cross(t_curr)
        if axis.length > 1e-6:
            angle = math.acos(max(-1.0, min(1.0, t_prev.dot(t_curr))))
            rot = Matrix.Rotation(angle, 3, axis.normalized())
            normal = (rot @ normal).normalized()
        normals.append(normal)

    # Arc length for consistent corrugation spacing
    arc_len = [0.0]
    for i in range(1, len(pts)):
        arc_len.append(arc_len[-1] + (pts[i] - pts[i - 1]).length)
    total_len = max(arc_len[-1], 1e-5)

    rings = []
    for i, p in enumerate(pts):
        t = tangents[i]
        n = normals[i]
        b = t.cross(n).normalized()
        if corrugation_amp > 0.0:
            phase = (arc_len[i] / total_len) * corrugation_freq * 2.0 * math.pi
            # Taper corrugation slightly near endpoints so flanges seat cleanly
            end_fade = min(1.0, min(i / 2.5, (len(pts) - 1 - i) / 2.5))
            r_here = radius + corrugation_amp * end_fade * math.sin(phase)
        else:
            r_here = radius

        ring = []
        for s in range(segments):
            ang = (s / segments) * 2.0 * math.pi
            offset = (n * math.cos(ang) + b * math.sin(ang)) * r_here
            ring.append(bm.verts.new(matrix @ (p + offset)))
        rings.append(ring)

    for i in range(len(rings) - 1):
        r0 = rings[i]
        r1 = rings[i + 1]
        for s in range(segments):
            sn = (s + 1) % segments
            f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.material_index = mat_idx

    if cap_ends:
        f0 = bm.faces.new(list(reversed(rings[0])))
        f0.material_index = mat_idx
        f1 = bm.faces.new(rings[-1])
        f1.material_index = mat_idx


def bm_add_flange_ring(bm, center, axis, radius, thickness, width=0.02,
                       segments=18, mat_idx=1):
    """Add a pipe collar/flange centered at `center` aligned with `axis`."""
    ax = Vector(axis).normalized()
    quat = Vector((0, 0, 1)).rotation_difference(ax)
    m = Matrix.Translation(Vector(center)) @ quat.to_matrix().to_4x4()
    bm_add_cylinder(
        bm,
        radius_bottom=radius + width,
        radius_top=radius + width,
        depth=thickness,
        segments=segments,
        matrix=m,
        cap_ends=True,
        mat_idx=mat_idx,
        bevel_ends=min(thickness * 0.22, width * 0.4),
    )


def bm_add_propeller_blade(bm, length=0.28, max_width=0.055, thickness=0.010,
                           pitch_deg=26.0, matrix=Matrix.Identity(4), mat_idx=0):
    """Add an aerodynamic steampunk brass fan/propeller blade extending along +X."""
    # Profile stations along X from hub (0.04) to tip (length)
    stations = [
        (0.035, 0.018, 0.012, 12.0),
        (0.090, 0.038, 0.010, pitch_deg),
        (0.175, max_width, 0.008, pitch_deg * 0.9),
        (0.245, max_width * 0.82, 0.006, pitch_deg * 0.78),
        (length, max_width * 0.30, 0.004, pitch_deg * 0.7),
    ]
    rings = []
    for x, w, t, pitch in stations:
        pr = math.radians(pitch)
        cp, sp = math.cos(pr), math.sin(pr)
        # 6-vertex airfoil-like cross-section in YZ plane
        hw = w * 0.5
        ht = t * 0.5
        local_pts = [
            (0.0, -hw, 0.0),
            (0.0, -hw * 0.35, ht),
            (0.0, hw * 0.35, ht),
            (0.0, hw, 0.0),
            (0.0, hw * 0.35, -ht),
            (0.0, -hw * 0.35, -ht),
        ]
        ring = []
        for _, ly, lz in local_pts:
            ry = ly * cp - lz * sp
            rz = ly * sp + lz * cp
            ring.append(bm.verts.new(matrix @ Vector((x, ry, rz))))
        rings.append(ring)

    n = 6
    for i in range(len(rings) - 1):
        r0 = rings[i]
        r1 = rings[i + 1]
        for j in range(n):
            jn = (j + 1) % n
            f = bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))
            f.material_index = mat_idx

    # Tip & root caps
    f_root = bm.faces.new(list(reversed(rings[0])))
    f_root.material_index = mat_idx
    f_tip = bm.faces.new(rings[-1])
    f_tip.material_index = mat_idx


def bm_add_curved_armor_plate(bm, radius_x, radius_y, height,
                              arc_start_deg, arc_end_deg,
                              thickness=0.035, seg_arc=16, seg_z=6,
                              taper_top=1.0, taper_bottom=1.0,
                              bulge_z=0.0, matrix=Matrix.Identity(4), mat_idx=0):
    """Create a thick curved cylindrical/barrel armor plate shell along Z in [-height/2, height/2]."""
    a0 = math.radians(arc_start_deg)
    a1 = math.radians(arc_end_deg)
    outer_grid = []
    inner_grid = []

    for iz in range(seg_z + 1):
        vz = iz / seg_z  # 0 bottom .. 1 top
        z = (vz - 0.5) * height
        taper = taper_bottom * (1.0 - vz) + taper_top * vz
        bulge = bulge_z * math.sin(vz * math.pi)
        rx_out = radius_x * taper + bulge
        ry_out = radius_y * taper + bulge
        rx_in = max(rx_out - thickness, 0.01)
        ry_in = max(ry_out - thickness, 0.01)

        row_out = []
        row_in = []
        for ia in range(seg_arc + 1):
            va = ia / seg_arc
            ang = a0 + (a1 - a0) * va
            ca, sa = math.cos(ang), math.sin(ang)
            row_out.append(bm.verts.new(matrix @ Vector((rx_out * ca, ry_out * sa, z))))
            row_in.append(bm.verts.new(matrix @ Vector((rx_in * ca, ry_in * sa, z))))
        outer_grid.append(row_out)
        inner_grid.append(row_in)

    # Outer & inner faces
    for iz in range(seg_z):
        for ia in range(seg_arc):
            f_out = bm.faces.new((
                outer_grid[iz][ia],
                outer_grid[iz][ia + 1],
                outer_grid[iz + 1][ia + 1],
                outer_grid[iz + 1][ia],
            ))
            f_out.material_index = mat_idx

            f_in = bm.faces.new((
                inner_grid[iz][ia + 1],
                inner_grid[iz][ia],
                inner_grid[iz + 1][ia],
                inner_grid[iz + 1][ia + 1],
            ))
            f_in.material_index = mat_idx

    # Top & bottom rims
    for ia in range(seg_arc):
        f_bot = bm.faces.new((
            outer_grid[0][ia + 1],
            outer_grid[0][ia],
            inner_grid[0][ia],
            inner_grid[0][ia + 1],
        ))
        f_bot.material_index = mat_idx
        f_top = bm.faces.new((
            outer_grid[seg_z][ia],
            outer_grid[seg_z][ia + 1],
            inner_grid[seg_z][ia + 1],
            inner_grid[seg_z][ia],
        ))
        f_top.material_index = mat_idx

    # Left & right side rims
    for iz in range(seg_z):
        f_l = bm.faces.new((
            inner_grid[iz][0],
            outer_grid[iz][0],
            outer_grid[iz + 1][0],
            inner_grid[iz + 1][0],
        ))
        f_l.material_index = mat_idx
        f_r = bm.faces.new((
            outer_grid[iz][seg_arc],
            inner_grid[iz][seg_arc],
            inner_grid[iz + 1][seg_arc],
            outer_grid[iz + 1][seg_arc],
        ))
        f_r.material_index = mat_idx
