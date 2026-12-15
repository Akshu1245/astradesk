"""Render the studio cameras and return the four screen corners for compositing.
Run in a disposable build directory with the bpy Python package.
"""

import bpy as b
import sys
import json
import os
import random
from mathutils import Vector
from math import sin, cos, pi
from bpy_extras.object_utils import world_to_camera_view

random.seed(42)
rand = random.uniform
if len(sys.argv) < 4:
    sys.exit("usage: studio.py WIDTH SAMPLES desk angle right")
b.ops.wm.read_factory_settings(use_empty=True)
scene = b.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = int(sys.argv[2])
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.cycles.diffuse_bounces = 4
scene.cycles.sample_clamp_indirect = 4
scene.render.resolution_x = int(sys.argv[1])
scene.render.resolution_y = scene.render.resolution_x * 9 // 16
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = -0.42
scene.world = b.data.worlds.new("Day")
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes["Background"]
bg.inputs[0].default_value = (0.60, 0.72, 1, 1)
bg.inputs[1].default_value = 0.22


def rgb(val):
    return tuple((int(val[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1.0,)


def mat(name, color, metal=0, rough=0.39, spec=None, scale=(1, 1, 1), strength=0):
    m = b.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    l = m.node_tree.links
    p = n["Principled BSDF"]
    p.inputs["Base Color"].default_value = rgb(color)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    if spec:
        a = n.new("ShaderNodeTexCoord")
        vm = n.new("ShaderNodeVectorMath")
        vm.operation = "MULTIPLY"
        vm.inputs[1].default_value = scale
        l.new(a.outputs["Generated"], vm.inputs[0])
        k = n.new("ShaderNodeTexNoise")
        k.inputs["Scale"].default_value = 5
        k.inputs["Detail"].default_value = 5
        k.inputs["Roughness"].default_value = 0.68
        l.new(vm.outputs[0], k.inputs[0])
        q = n.new("ShaderNodeValToRGB")
        q.color_ramp.elements[0].color = rgb(color)
        q.color_ramp.elements[1].color = rgb(spec)
        q.color_ramp.elements[0].position = 0.28
        q.color_ramp.elements[1].position = 0.71
        l.new(k.outputs[0], q.inputs[0])
        l.new(q.outputs[0], p.inputs["Base Color"])
        j = n.new("ShaderNodeBump")
        j.inputs["Strength"].default_value = 0.17
        j.inputs["Distance"].default_value = 0.00045
        l.new(k.outputs[0], j.inputs["Height"])
        l.new(j.outputs[0], p.inputs["Normal"])
    if strength:
        p.inputs["Emission Color"].default_value = rgb(color)
        p.inputs["Emission Strength"].default_value = strength
    return m


silver = mat("aluminium", "a1a6a8", 0.76, 0.27)
ivory = mat("porcelain", "efeee9", 0, 0.23)
keys = mat("keys", "f7f5ee", 0, 0.42)
black = mat("rim", "090b11", 0.22, 0.28)
charcoal = mat("polymer", "171619", 0.13, 0.4)
glass = mat("glass", "0a0f16", 0.26, 0.28)
coffee = mat("espresso", "28150a", 0, 0.17)
wall = mat("limewash", "c7bca9", 0, 0.8, "f5ead9", (6, 6, 6))
wood = mat("oak", "935833", 0, 0.4, "e9b975", (1.4, 42, 14))
nut = mat("walnut", "452418", 0, 0.48, "985339", (4, 4, 2))
cloth = mat("wool", "373539", 0, 0.84, "645849", (100, 60, 2))
window = mat("daylight", "fff4d8", strength=4)
fern = mat("fern", "0d3925", rough=0.46, spec="76844c", scale=(3, 1, 0.25))
leaf = mat("leaf", "132b12", rough=0.41, spec="497047", scale=(4, 1, 1))
terra = mat("terracotta", "b6572b", 0, 0.65, "d5784c", (12, 12, 8))
paper = mat("paper", "dad5c7")
sea = mat("ocean", "17344d")
accent = mat("sun", "fa5822")
brass = mat("brass", "c9a56f", 0.8)


def finish(m, bevel=0):
    o = b.context.object
    o.data.materials.append(m)
    if bevel:
        b.ops.object.transform_apply(location=False, rotation=False, scale=True)
        r = o.modifiers.new("edge", "BEVEL")
        r.width = bevel
        r.segments = 4
        r.harden_normals = True
        o.modifiers.new("normal", "WEIGHTED_NORMAL")
    return o


def box(p, dim, m, bevel=0.001):
    b.ops.mesh.primitive_cube_add(size=1, location=p)
    b.context.object.dimensions = dim
    return finish(m, bevel)


def tube(p, r, h, m, e=0.001):
    b.ops.mesh.primitive_cylinder_add(vertices=72, radius=r, depth=h, location=p)
    o = finish(m, e)
    for f in o.data.polygons:
        if len(f.vertices) == 4:
            f.use_smooth = True
    return o


def ball(p, s, m):
    b.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=p)
    o = finish(m)
    o.scale = s
    for f in o.data.polygons:
        f.use_smooth = True
    return o


def torus(p, r, d, m):
    b.ops.mesh.primitive_torus_add(
        location=p, major_radius=r, minor_radius=d, major_segments=64, minor_segments=16
    )
    o = finish(m)
    for f in o.data.polygons:
        f.use_smooth = True
    return o


def line(a, p, r, m):
    delta = Vector(p) - Vector(a)
    obj = tube((Vector(p) + Vector(a)) / 2, r, delta.length, m, 0)
    obj.rotation_euler = delta.to_track_quat("Z", "Y").to_euler()
    return obj


def area(pos, dest, power, size, col):
    b.ops.object.light_add(type="AREA", location=pos)
    o = b.context.object
    o.rotation_euler = (Vector(dest) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
    o.data.energy = power
    o.data.size = size
    o.data.color = col
    return o


def plant(x, y, z, s):
    tube((x, y, z + 0.075 * s), 0.091 * s, 0.15 * s, ivory, 0.009)
    tube((x, y, z + 0.151 * s), 0.082 * s, 0.002, nut, 0)
    for i in range(45):
        a = i * 2.4
        r = 0.09 * s
        tube(
            (x + cos(a) * r, y + sin(a) * r, z + 0.072 * s),
            0.003 * s,
            0.135 * s,
            ivory,
            0,
        )
    for i in range(32):
        a = i * 2.4
        r = rand(0.06, 0.203) * s
        dest = (
            x + cos(a) * r,
            y + sin(a) * r,
            z + (0.15 + rand(0.12, 0.45)) * s - r * 0.45,
        )
        base = (x, y, z + 0.14 * s)
        line(base, dest, 0.0019 * s, leaf)
        o = ball(
            dest,
            (rand(0.025, 0.046) * s, 0.004 * s, rand(0.071, 0.112) * s),
            random.choice((leaf, fern)),
        )
        o.rotation_euler = (rand(-0.54, 0.54), r * 5.2 / s, a)


box((0, 0, -0.024), (2.28, 1, 0.048), wood, 0.008)
box((0, 0.94, 1.1), (6, 0.08, 4), wall, 0)
box((0, -0.235, 0.002), (0.875, 0.388, 0.004), cloth, 0.002)
box((0, 0.08, 0.013), (0.237, 0.178, 0.014), silver, 0.006)
box((0, 0.102, 0.2), (0.103, 0.026, 0.374), silver, 0.006)
box((0, 0.038, 0.355), (0.78, 0.052, 0.45), charcoal, 0.015)
box((0, 0.01, 0.355), (0.781, 0.028, 0.448), silver, 0.009)
box((0, -0.004, 0.355), (0.78, 0.007, 0.449), black, 0.003)
box((0, -0.008, 0.355), (0.753, 0.001, 0.4235625), glass, 0)
ball((0, -0.008, 0.574), (0.0019, 0.0005, 0.0019), glass)
ball((0.373, -0.008, 0.137), (0.00095, 0.0003, 0.00095), window)
# A low profile mechanical keyboard.
box((-0.044, -0.302, 0.014), (0.327, 0.117, 0.018), silver, 0.006)
box((-0.044, -0.302, 0.021), (0.32, 0.11, 0.005), charcoal, 0.002)
for j in range(6):
    row = [1] * 16
    if j == 1:
        row = [1] * 14 + [2]
    if j == 2:
        row = [1.5] + [1] * 13 + [1.5]
    if j == 3:
        row = [1.75] + [1] * 12 + [2.25]
    if j == 4:
        row = [2.15] + [1] * 11 + [1.85, 1]
    if j == 5:
        row = [1, 1, 1, 1.3, 6.3, 1.4, 1, 1, 1, 1]
    x = -0.201
    for i, w in enumerate(row):
        p = (x + 0.0098 * w, -0.255 - j * 0.0188, 0.026)
        x += 0.0196 * w
        box(
            p,
            (0.0196 * w - 0.0018, 0.0166, 0.009),
            keys if (j, i) != (0, 0) else accent,
            0.0024,
        )
        if w < 4:
            box((p[0], p[1], 0.03055), (0.0016, 0.0013, 0.0001), charcoal, 0)
ball((0.264, -0.265, 0.016), (0.037, 0.062, 0.021), ivory)
box((0.264, -0.267, 0.0348), (0.0006, 0.049, 0.0004), silver, 0)
plant(0.604, 0.158, 0, 0.77)
tube((-0.466, -0.221, 0.006), 0.078, 0.009, nut, 0.003)
tube((-0.466, -0.221, 0.059), 0.050, 0.098, ivory, 0.006)
tube((-0.466, -0.221, 0.108), 0.045, 0.001, coffee, 0.0003)
torus((-0.466, -0.221, 0.109), 0.047, 0.003, ivory)
torus((-0.52, -0.221, 0.063), 0.032, 0.008, ivory).rotation_euler.x = pi / 2
for i, m in enumerate((sea, terra, ivory)):
    p = (0.546 + i * 0.008, -0.116 + i * 0.015, 0.014 + i * 0.028)
    for t, col, hg in [(0, paper, 0.024), (-0.012, m, 0.003), (0.012, m, 0.003)]:
        box(
            (p[0], p[1], p[2] + t), (0.171, 0.217, hg), col, 0.0007
        ).rotation_euler.z = -0.16 - i * 0.065
line((0.502, -0.21, 0.091), (0.603, -0.056, 0.091), 0.004, brass)
for i in range(26):
    box((0.454 + 0.043 * i, 0.876, 1.02), (0.027, 0.038, 3.1), nut, 0.003)
box((-0.637, 0.827, 0.646), (0.506, 0.039, 0.666), nut, 0.006)
box((-0.637, 0.805, 0.646), (0.484, 0.005, 0.644), ivory, 0.001)
box((-0.637, 0.79, 0.675), (0.38, 0.004, 0.493), sea, 0)
tube((-0.64, 0.781, 0.725), 0.149, 0.006, accent).rotation_euler.x = pi / 2
for i in range(9):
    box((-0.617, 0.774, 0.49 + i * 0.013), (0.328, 0.006, 0.004), paper, 0)
box((-0.81, 0.64, 0.211), (0.85, 0.29, 0.038), wood, 0.005)
plant(-0.882, 0.63, 0.233, 1.35)
for i in range(11):
    box(
        (-0.66 + 0.023 * i, 0.663, 0.327),
        (0.022, 0.152, rand(0.15, 0.245)),
        [paper, black, sea, ivory, terra][i % 5],
        0.001,
    )
for j in range(7):
    x = -1.32
    y = -0.61 + j * 0.31
    box((x, y, 1.225), (0.05, 0.018, 2.6), ivory, 0.003)
for i in range(10):
    box((-1.32, 0.37, 0.45 + 0.18 * i), (0.04, 2.3, 0.018), ivory, 0)
area((-1.5, -0.3, 1.52), (0.12, 0.68, 0.25), 115, 1.25, (1, 0.84, 0.62))
area((0.52, -1.2, 1.55), (0, 0, 0.2), 32, 1.45, (0.75, 0.83, 1))
area((0, 0.24, 0.22), (0, 0.87, 0.22), 7, 0.7, (1, 0.44, 0.11))
b.ops.object.light_add(type="SUN", location=(-2, -1, 1.6))
light = b.context.object
light.rotation_euler = Vector((2, 1.03, -1.05)).to_track_quat("-Z", "Y").to_euler()
light.data.energy = 6.5
light.data.angle = 0.022
light.data.color = (1, 0.752, 0.498)
b.ops.object.camera_add()
cam = b.context.object
scene.camera = cam
shots = {
    "desk": ((0.165, -1.63, 0.62), (0, 0, 0.276), 40.5, 2.8),
    "angle": ((-0.844, -1.156, 0.57), (-0.012, 0, 0.339), 51, 4.0),
    "right": ((0.715, -1.05, 0.50), (0.016, 0, 0.354), 45, 3.6),
}
for key in sys.argv[3:]:
    pos, target, focal, fstop = shots[key]
    cam.location = pos
    cam.rotation_euler = (
        (Vector(target) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
    )
    cam.data.lens = focal
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = (Vector(target) - Vector(pos)).length
    cam.data.dof.aperture_fstop = fstop
    b.context.view_layer.update()
    points = []
    for z in [0.355 + 0.4235625 / 2, 0.355 - 0.4235625 / 2]:
        for x in [-0.3765, 0.3765]:
            a = world_to_camera_view(scene, cam, Vector((x, -0.0085, z)))
            points.append(
                [
                    round(a[0] * scene.render.resolution_x, 3),
                    round((1 - a[1]) * scene.render.resolution_y, 3),
                ]
            )
    with open(key + ".json", "w") as out:
        json.dump(points, out)
    scene.render.filepath = os.path.abspath(key + ".png")
    b.ops.render.render(write_still=True)
