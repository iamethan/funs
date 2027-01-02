"""Stylized PBR materials for the Flame-Haired Dwarf Hammer & Shield Warrior.

Calibrated for vivid stylized saturation in both Blender Cycles (AgX) and Three.js WebGL (GLB).
"""

import bpy


# Direct linear-space PBR overrides exported into dwarf_warrior.glb for crisp Three.js rendering
DWARF_GLB_PBR = {
    "steel_light": ((0.30, 0.37, 0.46, 1.0), 0.80, 0.30),
    "steel_dark":  ((0.085, 0.105, 0.14, 1.0), 0.78, 0.40),
    "skin":        ((0.88, 0.50, 0.34, 1.0), 0.0, 0.56),
    "hair_orange": ((0.82, 0.125, 0.008, 1.0), 0.0, 0.48),
    "flame_yellow": ((1.0, 0.65, 0.04, 1.0), 0.0, 0.30),
    "wood":        ((0.26, 0.13, 0.068, 1.0), 0.0, 0.72),
    "leather":     ((0.12, 0.052, 0.032, 1.0), 0.0, 0.65),
    "leather_dark": ((0.032, 0.017, 0.014, 1.0), 0.0, 0.74),
    "eye_dark":    ((0.008, 0.007, 0.008, 1.0), 0.0, 0.25),
    "eye_orange":  ((1.0, 0.24, 0.01, 1.0), 0.0, 0.15),
    "teeth":       ((0.95, 0.93, 0.89, 1.0), 0.0, 0.20),
}


def _new_mat(name):
    mat = bpy.data.materials.new(name=name)
    if mat.node_tree is None:
        mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (620, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (280, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat, nt, bsdf


def _build_stylized_pbr(name, col_bright, col_dark, col_ao,
                        metallic=0.0, rough_min=0.35, rough_max=0.55,
                        noise_scale=10.0, bump_str=0.035, coat=0.0,
                        emissive_col=None, emissive_str=0.0):
    mat, nt, bsdf = _new_mat(name)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    tc.location = (-820, 0)

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.location = (-560, 140)
    noise.inputs["Scale"].default_value = noise_scale
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.58
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    mix_col = nt.nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    mix_col.location = (-260, 180)
    mix_col.inputs[6].default_value = (*col_dark, 1.0)
    mix_col.inputs[7].default_value = (*col_bright, 1.0)
    nt.links.new(noise.outputs["Fac"], mix_col.inputs[0])

    ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
    ao.samples = 10
    ao.location = (-560, 380)
    ao.inputs["Distance"].default_value = 0.24

    ao_ramp = nt.nodes.new("ShaderNodeValToRGB")
    ao_ramp.location = (-260, 380)
    ao_ramp.color_ramp.elements[0].position = 0.28
    ao_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ao_ramp.color_ramp.elements[1].position = 0.85
    ao_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(ao.outputs["AO"], ao_ramp.inputs["Fac"])

    mix_ao = nt.nodes.new("ShaderNodeMix")
    mix_ao.data_type = "RGBA"
    mix_ao.location = (10, 220)
    mix_ao.inputs[6].default_value = (*col_ao, 1.0)
    nt.links.new(ao_ramp.outputs["Color"], mix_ao.inputs[0])
    nt.links.new(mix_col.outputs[2], mix_ao.inputs[7])
    nt.links.new(mix_ao.outputs[2], bsdf.inputs["Base Color"])

    map_r = nt.nodes.new("ShaderNodeMapRange")
    map_r.location = (-120, -40)
    map_r.inputs["From Min"].default_value = 0.25
    map_r.inputs["From Max"].default_value = 0.75
    map_r.inputs["To Min"].default_value = rough_min
    map_r.inputs["To Max"].default_value = rough_max
    nt.links.new(noise.outputs["Fac"], map_r.inputs["Value"])
    nt.links.new(map_r.outputs["Result"], bsdf.inputs["Roughness"])

    if bump_str > 0.0:
        bump = nt.nodes.new("ShaderNodeBump")
        bump.location = (20, -220)
        bump.inputs["Strength"].default_value = bump_str
        bump.inputs["Distance"].default_value = 0.005
        nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs and coat > 0.0:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.22

    if emissive_col is not None and emissive_str > 0.0:
        bsdf.inputs["Emission Color"].default_value = (*emissive_col, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emissive_str

    mat.diffuse_color = (*col_bright, 1.0)
    return mat


def create_dwarf_materials():
    mats = {}

    # 0. Cool Blue-Grey Forged Steel Armor
    mats["steel_light"] = _build_stylized_pbr(
        "Mat_Dwarf_Steel_Light",
        col_bright=(0.36, 0.44, 0.54),
        col_dark=(0.18, 0.23, 0.30),
        col_ao=(0.045, 0.058, 0.08),
        metallic=0.80,
        rough_min=0.24,
        rough_max=0.38,
        noise_scale=9.0,
        bump_str=0.03,
        coat=0.12,
    )

    # 1. Dark Gunmetal Forged Iron (hammer barrel, trim, joints)
    mats["steel_dark"] = _build_stylized_pbr(
        "Mat_Dwarf_Steel_Dark",
        col_bright=(0.12, 0.145, 0.185),
        col_dark=(0.055, 0.068, 0.088),
        col_ao=(0.015, 0.018, 0.025),
        metallic=0.78,
        rough_min=0.34,
        rough_max=0.48,
        noise_scale=12.0,
        bump_str=0.05,
        coat=0.05,
    )

    # 2. Warm Stylized Peach Skin (lighter than fiery orange beard for crisp contrast!)
    mats["skin"] = _build_stylized_pbr(
        "Mat_Dwarf_Skin",
        col_bright=(0.92, 0.58, 0.42),
        col_dark=(0.76, 0.42, 0.28),
        col_ao=(0.38, 0.16, 0.10),
        metallic=0.0,
        rough_min=0.50,
        rough_max=0.64,
        noise_scale=14.0,
        bump_str=0.01,
    )

    # 3. DEEP VIVID FIERY ORANGE Hair / Beard / Brows / Flame Topknot (rich pumpkin-flame orange!)
    mats["hair_orange"] = _build_stylized_pbr(
        "Mat_Dwarf_Hair_Orange",
        col_bright=(0.82, 0.10, 0.002),
        col_dark=(0.48, 0.04, 0.001),
        col_ao=(0.14, 0.008, 0.0),
        metallic=0.0,
        rough_min=0.44,
        rough_max=0.58,
        noise_scale=11.0,
        bump_str=0.035,
        emissive_col=(0.95, 0.11, 0.002),
        emissive_str=0.05,
    )

    # 4. Luminous Warm Golden-Yellow Inner Flame Core (topknot heart!)
    mat_fy, _, bsdf_fy = _new_mat("Mat_Dwarf_Flame_Yellow")
    bsdf_fy.inputs["Base Color"].default_value = (1.0, 0.65, 0.04, 1.0)
    bsdf_fy.inputs["Roughness"].default_value = 0.28
    bsdf_fy.inputs["Emission Color"].default_value = (1.0, 0.58, 0.03, 1.0)
    bsdf_fy.inputs["Emission Strength"].default_value = 1.35
    mat_fy.diffuse_color = (1.0, 0.72, 0.10, 1.0)
    mats["flame_yellow"] = mat_fy

    # 5. Warm Oak Wood (Heater Shield Planks & Warhammer Haft)
    mats["wood"] = _build_stylized_pbr(
        "Mat_Dwarf_Wood",
        col_bright=(0.30, 0.155, 0.082),
        col_dark=(0.16, 0.078, 0.040),
        col_ao=(0.045, 0.020, 0.010),
        metallic=0.0,
        rough_min=0.64,
        rough_max=0.80,
        noise_scale=16.0,
        bump_str=0.07,
    )

    # 6. Rich Chestnut Leather (Quilted Tassets, Belt, Gloves, Boots)
    mats["leather"] = _build_stylized_pbr(
        "Mat_Dwarf_Leather",
        col_bright=(0.15, 0.068, 0.042),
        col_dark=(0.075, 0.032, 0.018),
        col_ao=(0.020, 0.008, 0.006),
        metallic=0.0,
        rough_min=0.56,
        rough_max=0.72,
        noise_scale=14.0,
        bump_str=0.05,
    )

    # 7. Dark Espresso Leather / Trim
    mats["leather_dark"] = _build_stylized_pbr(
        "Mat_Dwarf_Leather_Dark",
        col_bright=(0.038, 0.020, 0.016),
        col_dark=(0.016, 0.009, 0.008),
        col_ao=(0.005, 0.003, 0.003),
        metallic=0.0,
        rough_min=0.62,
        rough_max=0.80,
        noise_scale=18.0,
        bump_str=0.035,
    )

    # 8. Deep Ink-Black Comic Eye Sockets, Pupils & Mouth Cavity
    mat_ed, _, bsdf_ed = _new_mat("Mat_Dwarf_Eye_Dark")
    bsdf_ed.inputs["Base Color"].default_value = (0.008, 0.007, 0.008, 1.0)
    bsdf_ed.inputs["Roughness"].default_value = 0.25
    mat_ed.diffuse_color = (0.015, 0.015, 0.015, 1.0)
    mats["eye_dark"] = mat_ed

    # 9. Fierce Glowing Fiery-Orange Dwarf Iris
    mat_eo, _, bsdf_eo = _new_mat("Mat_Dwarf_Eye_Orange")
    bsdf_eo.inputs["Base Color"].default_value = (1.0, 0.24, 0.01, 1.0)
    bsdf_eo.inputs["Roughness"].default_value = 0.14
    bsdf_eo.inputs["Emission Color"].default_value = (1.0, 0.26, 0.01, 1.0)
    bsdf_eo.inputs["Emission Strength"].default_value = 2.2
    mat_eo.diffuse_color = (1.0, 0.34, 0.03, 1.0)
    mats["eye_orange"] = mat_eo

    # 10. Crisp White Grinning Teeth & Eye Specular Catchlight
    mat_tw, _, bsdf_tw = _new_mat("Mat_Dwarf_Teeth_White")
    bsdf_tw.inputs["Base Color"].default_value = (0.95, 0.93, 0.89, 1.0)
    bsdf_tw.inputs["Roughness"].default_value = 0.18
    mat_tw.diffuse_color = (0.96, 0.95, 0.92, 1.0)
    mats["teeth"] = mat_tw

    # 11. Studio Floor
    mat_fl, nt_f, bsdf_f = _new_mat("Mat_Dwarf_Floor")
    tc_f = nt_f.nodes.new("ShaderNodeTexCoord")
    brick = nt_f.nodes.new("ShaderNodeTexBrick")
    brick.inputs["Scale"].default_value = 1.8
    brick.inputs["Mortar Size"].default_value = 0.02
    brick.inputs["Color1"].default_value = (0.76, 0.74, 0.70, 1.0)
    brick.inputs["Color2"].default_value = (0.66, 0.64, 0.60, 1.0)
    brick.inputs["Mortar"].default_value = (0.38, 0.36, 0.34, 1.0)
    nt_f.links.new(tc_f.outputs["Object"], brick.inputs["Vector"])
    nt_f.links.new(brick.outputs["Color"], bsdf_f.inputs["Base Color"])
    bsdf_f.inputs["Roughness"].default_value = 0.82
    mats["floor"] = mat_fl

    return mats
