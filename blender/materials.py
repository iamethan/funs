"""Procedural PBR materials and packed textures for the Steampunk Boiler Mech."""

import math
import bpy
import numpy as np


def _new_material(name):
    mat = bpy.data.materials.new(name=name)
    if mat.node_tree is None:
        mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (640, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (280, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat, nt, bsdf, out


def _build_weathered_metal(name, color_bright, color_dark, color_crevice,
                           metallic=0.90, rough_min=0.22, rough_max=0.44,
                           noise_scale=9.0, bump_strength=0.06, coat=0.12):
    """Build a realistic weathered metallic shader with AO crevice grime & micro-bump."""
    mat, nt, bsdf, _ = _new_material(name)

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-860, 0)

    noise_macro = nt.nodes.new("ShaderNodeTexNoise")
    noise_macro.location = (-580, 180)
    noise_macro.inputs["Scale"].default_value = noise_scale
    noise_macro.inputs["Detail"].default_value = 9.0
    noise_macro.inputs["Roughness"].default_value = 0.62
    nt.links.new(tex_coord.outputs["Object"], noise_macro.inputs["Vector"])

    noise_micro = nt.nodes.new("ShaderNodeTexNoise")
    noise_micro.location = (-580, -140)
    noise_micro.inputs["Scale"].default_value = noise_scale * 8.0
    noise_micro.inputs["Detail"].default_value = 10.0
    noise_micro.inputs["Roughness"].default_value = 0.72
    nt.links.new(tex_coord.outputs["Object"], noise_micro.inputs["Vector"])

    # Color variation between bright burnished metal & darker patina
    mix_var = nt.nodes.new("ShaderNodeMix")
    mix_var.data_type = "RGBA"
    mix_var.location = (-280, 220)
    mix_var.inputs[6].default_value = (*color_dark, 1.0)
    mix_var.inputs[7].default_value = (*color_bright, 1.0)
    nt.links.new(noise_macro.outputs["Fac"], mix_var.inputs[0])

    # Ambient Occlusion for deep oily grime in rivets, panel seams & crevices
    ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
    ao.samples = 12
    ao.location = (-580, 420)
    ao.inputs["Distance"].default_value = 0.30

    ao_ramp = nt.nodes.new("ShaderNodeValToRGB")
    ao_ramp.location = (-280, 420)
    ao_ramp.color_ramp.elements[0].position = 0.30
    ao_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    ao_ramp.color_ramp.elements[1].position = 0.86
    ao_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    nt.links.new(ao.outputs["AO"], ao_ramp.inputs["Fac"])

    mix_ao = nt.nodes.new("ShaderNodeMix")
    mix_ao.data_type = "RGBA"
    mix_ao.location = (10, 260)
    mix_ao.inputs[6].default_value = (*color_crevice, 1.0)
    nt.links.new(ao_ramp.outputs["Color"], mix_ao.inputs[0])
    nt.links.new(mix_var.outputs[2], mix_ao.inputs[7])
    nt.links.new(mix_ao.outputs[2], bsdf.inputs["Base Color"])

    # Roughness variation (crevices rougher soot, exposed curves crisp metallic polish)
    map_rough = nt.nodes.new("ShaderNodeMapRange")
    map_rough.location = (-180, -20)
    map_rough.inputs["From Min"].default_value = 0.25
    map_rough.inputs["From Max"].default_value = 0.75
    map_rough.inputs["To Min"].default_value = rough_min
    map_rough.inputs["To Max"].default_value = rough_max
    nt.links.new(noise_macro.outputs["Fac"], map_rough.inputs["Value"])

    rough_ao = nt.nodes.new("ShaderNodeMix")
    rough_ao.data_type = "FLOAT"
    rough_ao.location = (40, -20)
    rough_ao.inputs[2].default_value = min(0.88, rough_max + 0.28)
    nt.links.new(ao_ramp.outputs["Color"], rough_ao.inputs[0])
    nt.links.new(map_rough.outputs["Result"], rough_ao.inputs[3])
    nt.links.new(rough_ao.outputs[0], bsdf.inputs["Roughness"])

    # Micro brushed/hammered surface bump
    bump = nt.nodes.new("ShaderNodeBump")
    bump.location = (20, -240)
    bump.inputs["Strength"].default_value = bump_strength
    bump.inputs["Distance"].default_value = 0.008
    nt.links.new(noise_micro.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs and coat > 0.0:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.20

    # Set clean GLB/viewport base fallback color
    mat.diffuse_color = (*color_bright, 1.0)
    return mat


def _create_gauge_dial_image(size=512):
    """Generate a high-contrast cream vintage pressure gauge dial texture and pack it."""
    img = bpy.data.images.new("PressureGaugeDial", width=size, height=size, alpha=True)

    yy, xx = np.mgrid[0:size, 0:size]
    nx = (xx - size * 0.5) / (size * 0.5)
    ny = (yy - size * 0.5) / (size * 0.5)
    r = np.sqrt(nx * nx + ny * ny)
    ang = np.arctan2(ny, nx)  # -pi..pi

    rgba = np.ones((size, size, 4), dtype=np.float32)
    vignette = np.clip(1.0 - 0.18 * (r ** 2.0), 0.78, 1.0)
    rgba[..., 0] = 0.96 * vignette
    rgba[..., 1] = 0.93 * vignette
    rgba[..., 2] = 0.84 * vignette

    # Crisp black outer dial ring
    ring_outer = (r > 0.82) & (r < 0.90)
    rgba[ring_outer, :3] = [0.06, 0.05, 0.04]

    # Inner decorative circle
    ring_inner = (r > 0.56) & (r < 0.59)
    rgba[ring_inner, :3] = [0.16, 0.13, 0.10]

    # Red danger zone arc on right side
    red_zone = (r > 0.71) & (r < 0.80) & (ang > -0.75) & (ang < 0.55)
    rgba[red_zone, :3] = [0.80, 0.12, 0.06]

    # Bold radial tick marks around upper 270 degrees
    in_arc = ~((ang < -1.10) & (ang > -2.04))
    tick_major = np.abs(np.sin((ang + math.pi * 0.5) * 6.0))
    major_mask = in_arc & (r > 0.59) & (r < 0.82) & (tick_major < 0.065)
    rgba[major_mask, :3] = [0.04, 0.03, 0.025]

    tick_minor = np.abs(np.sin((ang + math.pi * 0.5) * 24.0))
    minor_mask = in_arc & (r > 0.70) & (r < 0.82) & (tick_minor < 0.095)
    rgba[minor_mask, :3] = [0.12, 0.10, 0.08]

    # Center pivot cap dot
    center_dot = r < 0.085
    rgba[center_dot, :3] = [0.08, 0.06, 0.05]

    img.pixels.foreach_set(rgba.ravel())
    img.pack()
    return img


def create_mech_materials():
    """Create and return the full material dictionary for the Steampunk Boiler Mech."""
    mats = {}

    # 1. Primary Burnished Copper-Bronze Armor (deep warm golden-copper matching reference!)
    mats["brass"] = _build_weathered_metal(
        "Mat_Brass_Armor",
        color_bright=(0.66, 0.35, 0.13),
        color_dark=(0.38, 0.18, 0.065),
        color_crevice=(0.075, 0.035, 0.015),
        metallic=0.92,
        rough_min=0.19,
        rough_max=0.38,
        noise_scale=6.5,
        bump_strength=0.06,
        coat=0.14,
    )

    # 2. Darker Aged Bronze (rivets, seam straps, pipes, flanges, cuffs)
    mats["brass_dark"] = _build_weathered_metal(
        "Mat_Brass_Dark",
        color_bright=(0.44, 0.22, 0.085),
        color_dark=(0.22, 0.105, 0.04),
        color_crevice=(0.045, 0.02, 0.008),
        metallic=0.88,
        rough_min=0.28,
        rough_max=0.48,
        noise_scale=10.0,
        bump_strength=0.075,
        coat=0.06,
    )

    # 3. Dark Charcoal Cast Iron / Gunmetal (legs, elbows, gas mask, hoses, inner chassis)
    # Rich dark soot-charcoal slate so brass plates pop dramatically against limbs!
    mats["iron"] = _build_weathered_metal(
        "Mat_Cast_Iron",
        color_bright=(0.115, 0.128, 0.132),
        color_dark=(0.048, 0.054, 0.058),
        color_crevice=(0.014, 0.016, 0.018),
        metallic=0.78,
        rough_min=0.36,
        rough_max=0.58,
        noise_scale=13.0,
        bump_strength=0.10,
        coat=0.04,
    )

    # 4. Sooty Blackened Steel Recess (chimney flues, deep pistons, gauge needle)
    mats["iron_dark"] = _build_weathered_metal(
        "Mat_Iron_Dark",
        color_bright=(0.042, 0.045, 0.048),
        color_dark=(0.018, 0.020, 0.022),
        color_crevice=(0.006, 0.007, 0.008),
        metallic=0.68,
        rough_min=0.45,
        rough_max=0.70,
        noise_scale=16.0,
        bump_strength=0.08,
        coat=0.0,
    )

    # 5. Glowing Cool-White Goggles (crisp bright pale white-cyan lenses)
    mat_goggle, _, bsdf_g, _ = _new_material("Mat_Glow_Goggles")
    bsdf_g.inputs["Base Color"].default_value = (0.88, 0.96, 1.0, 1.0)
    bsdf_g.inputs["Roughness"].default_value = 0.08
    bsdf_g.inputs["Emission Color"].default_value = (0.85, 0.95, 1.0, 1.0)
    bsdf_g.inputs["Emission Strength"].default_value = 4.8
    mat_goggle.diffuse_color = (0.9, 0.96, 1.0, 1.0)
    mats["glow_goggle"] = mat_goggle

    # 6. Glowing Deep Fiery Red-Orange Respirator Valve (rich crimson glow under AgX!)
    mat_red, _, bsdf_r, _ = _new_material("Mat_Glow_Red_Valve")
    bsdf_r.inputs["Base Color"].default_value = (0.55, 0.015, 0.004, 1.0)
    bsdf_r.inputs["Roughness"].default_value = 0.14
    bsdf_r.inputs["Emission Color"].default_value = (1.0, 0.022, 0.003, 1.0)
    bsdf_r.inputs["Emission Strength"].default_value = 2.4
    mat_red.diffuse_color = (0.95, 0.10, 0.02, 1.0)
    mats["glow_red"] = mat_red

    # 7. Glowing Warm Furnace Amber-Orange Boiler Core & Lower Lamp
    mat_amber, _, bsdf_a, _ = _new_material("Mat_Glow_Amber_Core")
    bsdf_a.inputs["Base Color"].default_value = (0.78, 0.24, 0.02, 1.0)
    bsdf_a.inputs["Roughness"].default_value = 0.12
    bsdf_a.inputs["Emission Color"].default_value = (1.0, 0.26, 0.012, 1.0)
    bsdf_a.inputs["Emission Strength"].default_value = 3.2
    mat_amber.diffuse_color = (1.0, 0.42, 0.05, 1.0)
    mats["glow_amber"] = mat_amber

    # 8. Pressure Gauge Dial (crisp parchment dial with tick marks)
    dial_img = _create_gauge_dial_image(512)
    mat_dial, nt_d, bsdf_d, _ = _new_material("Mat_Gauge_Dial")
    tex_node = nt_d.nodes.new("ShaderNodeTexImage")
    tex_node.image = dial_img
    tex_node.location = (-240, 120)
    nt_d.links.new(tex_node.outputs["Color"], bsdf_d.inputs["Base Color"])
    bsdf_d.inputs["Roughness"].default_value = 0.30
    bsdf_d.inputs["Specular IOR Level"].default_value = 0.35
    if "Coat Weight" in bsdf_d.inputs:
        bsdf_d.inputs["Coat Weight"].default_value = 0.55
        bsdf_d.inputs["Coat Roughness"].default_value = 0.05
    mat_dial.diffuse_color = (0.94, 0.90, 0.80, 1.0)
    mats["gauge_dial"] = mat_dial

    # 9. Stylized Billowing Steam Clouds (soft smoky warm-grey feathered alpha!)
    mat_steam, nt_s, bsdf_s, out_s = _new_material("Mat_Steam_Cloud")
    tc_s = nt_s.nodes.new("ShaderNodeTexCoord")
    tc_s.location = (-740, 0)
    noise_s = nt_s.nodes.new("ShaderNodeTexNoise")
    noise_s.location = (-500, 160)
    noise_s.inputs["Scale"].default_value = 3.6
    noise_s.inputs["Detail"].default_value = 7.0
    noise_s.inputs["Roughness"].default_value = 0.65
    nt_s.links.new(tc_s.outputs["Object"], noise_s.inputs["Vector"])

    # Painterly smoky color gradient (cool grey undersides, warm parchment highlights)
    ramp_col = nt_s.nodes.new("ShaderNodeValToRGB")
    ramp_col.location = (-220, 180)
    ramp_col.color_ramp.elements[0].position = 0.25
    ramp_col.color_ramp.elements[0].color = (0.48, 0.50, 0.47, 1.0)
    ramp_col.color_ramp.elements[1].position = 0.78
    ramp_col.color_ramp.elements[1].color = (0.86, 0.85, 0.79, 1.0)
    nt_s.links.new(noise_s.outputs["Fac"], ramp_col.inputs["Fac"])
    nt_s.links.new(ramp_col.outputs["Color"], bsdf_s.inputs["Base Color"])
    bsdf_s.inputs["Roughness"].default_value = 0.95
    if "Subsurface Weight" in bsdf_s.inputs:
        bsdf_s.inputs["Subsurface Weight"].default_value = 0.25

    # Soft feathered edges using Layer Weight Facing^1.6 * Noise -> Mix Transparent BSDF
    lw = nt_s.nodes.new("ShaderNodeLayerWeight")
    lw.location = (-520, -180)
    lw.inputs["Blend"].default_value = 0.42

    inv_f = nt_s.nodes.new("ShaderNodeMath")
    inv_f.operation = "SUBTRACT"
    inv_f.location = (-320, -180)
    inv_f.inputs[0].default_value = 1.0
    nt_s.links.new(lw.outputs["Facing"], inv_f.inputs[1])

    pow_f = nt_s.nodes.new("ShaderNodeMath")
    pow_f.operation = "POWER"
    pow_f.location = (-140, -180)
    pow_f.inputs[1].default_value = 1.75
    nt_s.links.new(inv_f.outputs["Value"], pow_f.inputs[0])

    mul_alpha = nt_s.nodes.new("ShaderNodeMath")
    mul_alpha.operation = "MULTIPLY"
    mul_alpha.location = (50, -180)
    mul_alpha.inputs[1].default_value = 0.72
    nt_s.links.new(pow_f.outputs["Value"], mul_alpha.inputs[0])

    transp = nt_s.nodes.new("ShaderNodeBsdfTransparent")
    transp.location = (280, -200)

    mix_sh = nt_s.nodes.new("ShaderNodeMixShader")
    mix_sh.location = (520, 0)
    nt_s.links.new(mul_alpha.outputs["Value"], mix_sh.inputs["Fac"])
    nt_s.links.new(transp.outputs["BSDF"], mix_sh.inputs[1])
    nt_s.links.new(bsdf_s.outputs["BSDF"], mix_sh.inputs[2])
    nt_s.links.new(mix_sh.outputs["Shader"], out_s.inputs["Surface"])

    mat_steam.diffuse_color = (0.78, 0.78, 0.74, 0.45)
    mats["steam"] = mat_steam

    # 10. Workshop Stone-Tiled Floor (warm parchment-grey stone tiles echoing reference!)
    mat_floor, nt_f, bsdf_f, _ = _new_material("Mat_Studio_Floor")
    tc_f = nt_f.nodes.new("ShaderNodeTexCoord")
    tc_f.location = (-780, 0)
    mapping_f = nt_f.nodes.new("ShaderNodeMapping")
    mapping_f.location = (-580, 0)
    mapping_f.name = "FloorMapping"
    nt_f.links.new(tc_f.outputs["Object"], mapping_f.inputs["Vector"])

    brick = nt_f.nodes.new("ShaderNodeTexBrick")
    brick.location = (-320, 120)
    brick.offset = 0.5
    brick.inputs["Scale"].default_value = 1.45
    brick.inputs["Mortar Size"].default_value = 0.022
    brick.inputs["Mortar Smooth"].default_value = 0.18
    brick.inputs["Color1"].default_value = (0.68, 0.64, 0.55, 1.0)
    brick.inputs["Color2"].default_value = (0.56, 0.52, 0.45, 1.0)
    brick.inputs["Mortar"].default_value = (0.20, 0.19, 0.16, 1.0)
    brick.inputs["Brick Width"].default_value = 0.68
    brick.inputs["Row Height"].default_value = 0.42
    nt_f.links.new(mapping_f.outputs["Vector"], brick.inputs["Vector"])

    noise_f = nt_f.nodes.new("ShaderNodeTexNoise")
    noise_f.location = (-320, -160)
    noise_f.inputs["Scale"].default_value = 5.5
    noise_f.inputs["Detail"].default_value = 8.0
    nt_f.links.new(mapping_f.outputs["Vector"], noise_f.inputs["Vector"])

    mix_f = nt_f.nodes.new("ShaderNodeMix")
    mix_f.data_type = "RGBA"
    mix_f.blend_type = "MULTIPLY"
    mix_f.location = (-40, 100)
    mix_f.inputs[0].default_value = 0.28
    nt_f.links.new(brick.outputs["Color"], mix_f.inputs[6])
    nt_f.links.new(noise_f.outputs["Color"], mix_f.inputs[7])
    nt_f.links.new(mix_f.outputs[2], bsdf_f.inputs["Base Color"])

    bump_f = nt_f.nodes.new("ShaderNodeBump")
    bump_f.location = (20, -160)
    bump_f.inputs["Strength"].default_value = 0.14
    nt_f.links.new(brick.outputs["Fac"], bump_f.inputs["Height"])
    nt_f.links.new(bump_f.outputs["Normal"], bsdf_f.inputs["Normal"])

    bsdf_f.inputs["Roughness"].default_value = 0.80
    mat_floor.diffuse_color = (0.64, 0.60, 0.52, 1.0)
    mats["floor"] = mat_floor

    return mats
