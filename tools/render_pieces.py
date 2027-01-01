"""Build the six original chess models and render a sheet for each finish.

Run from the project root in background mode. Pass finish names after --
to render only a subset, for example -- cyan pink.
Use -- glb for the real-time mesh set.
"""

import sys
from math import cos, pi, radians, sin
from pathlib import Path

import bpy
import numpy as np

if not bpy.app.background:
    raise RuntimeError("Run this script with Blender's --background flag.")
names = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
realtime = names == ["glb"]
output = Path(__file__).resolve().parent.parent / "public" / "pieces"
output.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.render.engine = "CYCLES"
s.render.film_transparent = True
s.render.image_settings.color_mode = "RGBA"
s.render.image_settings.file_format = "WEBP"
s.render.image_settings.quality = 96
s.view_settings.view_transform = "Standard"
s.view_settings.look = "None"
s.cycles.samples = 10
s.cycles.use_denoising = False
s.cycles.max_bounces = 8
s.cycles.glossy_bounces = 4
s.cycles.transmission_bounces = 6
s.cycles.sample_clamp_indirect = 10
s.cycles.use_adaptive_sampling = True
s.cycles.adaptive_threshold = 0.058
s.render.resolution_x = 6 * 240
s.render.resolution_y = 456
s.render.resolution_percentage = 75
camdata = bpy.data.cameras.new("Camera")
cam = s.camera = bpy.data.objects.new("Camera", camdata)
s.collection.objects.link(cam)
cam.location = (0, -17, 0.7 + 17 * 0.383864)
cam.rotation_euler = (radians(69), 0, 0)
camdata.type = "ORTHO"
camdata.ortho_scale = 6
# photographic softboxes and strip lights in reflection
world = s.world = bpy.data.worlds.new("Studio")
world.use_nodes = True
n = world.node_tree.nodes
env = n.new("ShaderNodeTexEnvironment")
world.node_tree.links.new(env.outputs[0], n["Background"].inputs[0])


def lighting():
    w, h = 1024, 512
    im = env.image = bpy.data.images.new("Reflections", width=w, height=h, float_buffer=True)
    yy, xx = np.mgrid[-90:90:512j, -180:180:1024j]
    table = np.zeros((h, w, 4))
    table[:, :, :] = (0.028, 0.032, 0.085, 1)

    def light(x, y, rx, ry, brightness, c=(1, 0.96, 1), blur=8, tilt=0):
        vals = np.exp(-(((xx - x - yy * tilt) / rx) ** blur) - ((yy - y) / ry) ** blur) * brightness
        for i in range(3):
            table[:, :, i] += c[i] * vals

    light(-75, 25, 27, 21, 0.25)
    light(110, 22, 35, 48, 1.1, (0.6, 0.78, 1), 2)
    light(-40, 29, 12, 40, 7, tilt=0.12)
    light(-17, 25, 2, 47, 4, tilt=0.12)
    light(8, 10, 3.5, 65, 11, tilt=0.12)
    light(45, 26, 14, 33, 2.4, (0.35, 0.66, 1))
    light(62, 22, 2, 40, 12)
    light(-156, 5, 4, 42, 12)
    light(-143, 25, 11, 40, 2.2, (0.3, 0.56, 1))
    light(158, 19, 14, 55, 5)
    light(137, 28, 3, 44, 4)
    light(-117, 4, 4, 30, 1.5)
    light(113, 18, 6, 43, 14)
    light(90, 80, 130, 9, 4)
    light(-100, 65, 70, 9, 3)
    light(0, -35, 300, 4, 2, (0.78, 0.88, 1))
    light(0, -61, 300, 8, 0.65)
    light(0, -13, 300, 2, 1)
    im.pixels.foreach_set(table.astype("float32").ravel())
    im.update()


lighting()
n["Background"].inputs[1].default_value = 0.265


def color(c):
    return (*[int(c[j : j + 2], 16) ** 2.2 / 255**2.2 for j in (0, 2, 4)], 1)


def material(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m


body = material("Core")
trim = material("Filigree")
rim = material("Girdle")
detail = material("Detail")


def surface(m, hexcol, metal=0.45, rough=0.14, glass=0, em=0, edge=0, coating=0.25):
    col = color(hexcol)
    nodes = m.node_tree.nodes
    nodes.clear()
    bs = nodes.new("ShaderNodeBsdfPrincipled")

    def link(a, b):
        m.node_tree.links.new(a, b)

    def setprop(k, v):
        bs.inputs[k].default_value = v

    for k, v in [
        ("Base Color", col),
        ("Metallic", metal),
        ("Roughness", rough),
        ("Coat Weight", coating),
        ("Coat Roughness", 0.078),
        ("Transmission Weight", glass),
        ("IOR", 1.50),
        ("Emission Color", col),
        ("Emission Strength", em),
    ]:
        setprop(k, v)
    if em > 2:
        ray = nodes.new("ShaderNodeLightPath")
        mul = nodes.new("ShaderNodeMath")
        mul.operation = "MULTIPLY_ADD"
        mul.inputs[1].default_value = em
        mul.inputs[2].default_value = 0.18
        link(ray.outputs[0], mul.inputs[0])
        link(mul.outputs[0], bs.inputs["Emission Strength"])
    elif edge:
        fall = nodes.new("ShaderNodeLayerWeight")
        fall.inputs["Blend"].default_value = 0.45
        mul = nodes.new("ShaderNodeMath")
        mul.operation = "MULTIPLY_ADD"
        mul.inputs[1].default_value = edge
        mul.inputs[2].default_value = em
        link(fall.outputs["Facing"], mul.inputs[0])
        link(mul.outputs[0], bs.inputs["Emission Strength"])
    link(bs.outputs[0], nodes.new("ShaderNodeOutputMaterial").inputs[0])


def finish(obj, mat=body, smooth=True, bevel=None, sub=0):
    obj.data.materials.append(mat)
    if smooth:
        for p in obj.data.polygons:
            p.use_smooth = True
    if bevel:
        b = obj.modifiers.new("Polish", "BEVEL")
        b.width = bevel
        b.segments = 3
        b.harden_normals = True
        obj.modifiers.new("Normals", "WEIGHTED_NORMAL")
    if sub:
        m = obj.modifiers.new("Carved", "SUBSURF")
        m.render_levels = sub
        m.levels = 1
    return obj


def mesh(verts, faces, mat=body, smooth=True, bevel=None, sub=0):
    data = bpy.data.meshes.new("Turned")
    data.from_pydata(verts, [], faces)
    data.update()
    o = bpy.data.objects.new("Carving", data)
    s.collection.objects.link(o)
    return finish(o, mat, smooth, bevel, sub)


def sphere(x, y, z, r, mat=body, k=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=32 if realtime else 48, ring_count=18 if realtime else 28, radius=r, location=(x, y, z)
    )
    o = bpy.context.object
    o.scale = k
    return finish(o, mat)


def lathe(profile, mat=body, n=96, wave=0):
    if realtime:
        n = 48 if wave else 40
    verts = []
    faces = []
    for j, (z, r) in enumerate(profile):
        for i in range(n):
            a = 2 * pi * i / n
            w = r * (1 + wave * sin(12 * a))
            verts.append((X + w * cos(a), w * sin(a), z))
            if j:
                k = j * n + i
                l = j * n + (i + 1) % n
                faces.append((k - n, l - n, l, k))
    faces.append(tuple(range(n - 1, -1, -1)))
    faces.append(tuple(range(len(verts) - n, len(verts))))
    return mesh(verts, faces, mat)


def ring(z, r, t, m=trim):
    bpy.ops.mesh.primitive_torus_add(
        location=(X, 0, z),
        major_radius=r,
        minor_radius=t,
        major_segments=40 if realtime else 80,
        minor_segments=8 if realtime else 14,
    )
    return finish(bpy.context.object, m)


def band(z, r, t=0.01, m=trim):
    lathe(
        [
            (z - t, r - 0.018),
            (z - t, r - 0.004),
            (z - t * 0.5, r),
            (z + t * 0.55, r),
            (z + t, r - 0.004),
            (z + t, r - 0.018),
        ],
        m,
    )


def base(k=1):
    lathe(
        [
            (z * k, r * k)
            for z, r in [
                (0, 0.31),
                (0.005, 0.344),
                (0.012, 0.357),
                (0.03, 0.371),
                (0.046, 0.37),
                (0.053, 0.365),
                (0.067, 0.356),
                (0.08, 0.34),
                (0.092, 0.334),
                (0.099, 0.333),
                (0.113, 0.343),
                (0.132, 0.349),
                (0.15, 0.348),
                (0.166, 0.341),
                (0.19, 0.318),
                (0.204, 0.29),
                (0.223, 0.26),
                (0.228, 0.256),
                (0.24, 0.254),
                (0.245, 0.244),
                (0.25, 0.235),
            ]
        ]
    )
    band(0.057 * k, 0.369 * k, (0.019 if realtime else 0.014) * k, rim)
    ring(0.103 * k, 0.339 * k, 0.007 * k)
    band(0.232 * k, 0.261 * k, 0.009 * k)
    ring(0.248 * k, 0.237 * k, 0.008 * k, body)


def collar(z, r):
    lathe(
        [
            (z + dz, t * r)
            for dz, t in [
                (-0.066, 0.63),
                (-0.058, 0.71),
                (-0.04, 0.82),
                (-0.032, 0.94),
                (-0.025, 0.99),
                (-0.014, 1),
                (-0.009, 1),
                (0.003, 0.98),
                (0.01, 0.93),
                (0.018, 0.82),
                (0.023, 0.73),
                (0.031, 0.7),
                (0.037, 0.69),
                (0.045, 0.6),
            ]
        ]
    )
    ring(z - 0.019, r, 0.008)
    ring(z + 0.033, r * 0.7, 0.011, body)


def shaft(h, k=1, wave=0):
    lathe(
        [
            (0.21 * k + (h - 0.21 * k) * v, r * k)
            for v, r in [
                (0, 0.234),
                (0.05, 0.24),
                (0.08, 0.224),
                (0.16, 0.19),
                (0.28, 0.158),
                (0.46, 0.133),
                (0.67, 0.118),
                (0.82, 0.117),
                (0.9, 0.126),
                (0.98, 0.152),
                (1, 0.159),
            ]
        ],
        body,
        96,
        0.018 if realtime else wave,
    )


def pawn():
    base(0.79)
    shaft(0.486, 0.79)
    collar(0.467, 0.175)
    sphere(X, 0, 0.635, 0.154)


def king():
    base(1.04)
    shaft(0.92, 1.04)
    collar(0.92, 0.271)
    lathe(
        [
            (0.942, 0.165),
            (0.956, 0.179),
            (0.972, 0.18),
            (0.986, 0.171),
            (1.003, 0.167),
            (1.033, 0.174),
            (1.075, 0.193),
            (1.111, 0.218),
            (1.147, 0.246),
            (1.164, 0.25),
            (1.178, 0.241),
            (1.192, 0.211),
            (1.198, 0.15),
            (1.214, 0.134),
            (1.232, 0.112),
            (1.243, 0.079),
        ],
        body,
        96,
        0.019,
    )
    ring(1.167, 0.246, 0.011)
    band(0.976, 0.185, 0.011)
    shape = [
        (-0.053, 1.22),
        (0.053, 1.22),
        (0.053, 1.328),
        (0.157, 1.328),
        (0.157, 1.428),
        (0.053, 1.428),
        (0.053, 1.535),
        (-0.053, 1.535),
        (-0.053, 1.428),
        (-0.157, 1.428),
        (-0.157, 1.328),
        (-0.053, 1.328),
    ]
    verts = [(X + x, y, z) for y in [-0.05, 0.05] for x, z in shape]
    mesh(
        verts,
        [tuple(range(12)), tuple(range(23, 11, -1))]
        + [(i, i + 12, (i + 1) % 12 + 12, (i + 1) % 12) for i in range(12)],
        trim,
        False,
        0.011,
    )


def queen():
    base()
    shaft(0.856, 1)
    collar(0.85, 0.26)
    lathe(
        [
            (0.873, 0.136),
            (0.888, 0.162),
            (0.899, 0.168),
            (0.921, 0.164),
            (0.94, 0.146),
            (0.965, 0.158),
            (1.0, 0.174),
            (1.084, 0.208),
            (1.123, 0.21),
            (1.15, 0.185),
            (1.194, 0.12),
            (1.215, 0.068),
        ],
        body,
    )
    band(0.913, 0.174)
    sphere(X, 0, 1.267, 0.073)
    # scalloped crown
    verts = []
    faces = []
    n = 108 if realtime else 144
    for j, (z, r, t) in enumerate(
        [
            (0.94, 0.146, 0),
            (0.976, 0.17, 0),
            (1.083, 0.228, 0.15),
            (1.129, 0.256, 0.4),
            (1.16, 0.278, 1),
            (1.168, 0.277, 1),
            (1.169, 0.246, 1),
            (1.16, 0.245, 1),
            (1.1, 0.204, 0.25),
            (0.988, 0.135, 0),
        ]
    ):
        for i in range(n):
            a = 2 * pi * i / n
            f = ((cos(9 * a + pi / 2) + 1) * 0.5) ** 2
            verts.append((X + (r + t * f * 0.028) * cos(a), (r + t * f * 0.028) * sin(a), z + t * f * 0.148))
            if j:
                k = j * n + i
                l = j * n + (i + 1) % n
                faces.append((k - n, l - n, l, k))
    mesh(verts, faces, body)
    for i in range(9):
        a = (2 * pi * i - pi / 2) / 9
        sphere(X + 0.29 * cos(a), 0.29 * sin(a), 1.315, 0.033, trim)
    ring(1.042, 0.211, 0.009)


def rook():
    base(0.94)
    lathe(
        [
            (0.22, 0.247),
            (0.255, 0.26),
            (0.281, 0.24),
            (0.3, 0.227),
            (0.322, 0.218),
            (0.441, 0.202),
            (0.64, 0.184),
            (0.705, 0.197),
            (0.726, 0.222),
            (0.74, 0.234),
            (0.75, 0.233),
            (0.768, 0.25),
            (0.79, 0.287),
            (0.807, 0.305),
            (0.825, 0.309),
            (0.862, 0.309),
            (0.876, 0.29),
            (0.876, 0.202),
            (0.83, 0.193),
            (0.81, 0.177),
        ]
    )
    band(0.29, 0.239, 0.009)
    ring(0.748, 0.241, 0.012)
    band(0.827, 0.313, 0.012)
    for j in range(6):
        verts = []
        for i in range(9):
            a = (j + 0.5 + (i / 8 - 0.5) * 0.62) * pi / 3
            for r, z in [(0.21, 0.856), (0.309, 0.856), (0.309, 1.03), (0.21, 1.03)]:
                verts.append((X + r * cos(a), r * sin(a), z))
        faces = [(0, 1, 2, 3), (35, 34, 33, 32)]
        for i in range(8):
            for k in range(4):
                a = 4 * i + k
                b = 4 * i + (k + 1) % 4
                faces.append((a, a + 4, b + 4, b))
        mesh(verts, faces, body, False, 0.009)


def bishop():
    base(0.91)
    shaft(0.755, 0.91)
    collar(0.742, 0.228)
    cap = lathe(
        [
            (0.755, 0.123),
            (0.783, 0.151),
            (0.804, 0.157),
            (0.826, 0.151),
            (0.84, 0.129),
            (0.859, 0.161),
            (0.892, 0.182),
            (0.938, 0.192),
            (0.975, 0.19),
            (1.017, 0.179),
            (1.067, 0.156),
            (1.179, 0.066),
            (1.206, 0.043),
        ]
    )
    ring(0.806, 0.151, 0.009)
    bpy.ops.mesh.primitive_cube_add(location=(X + 0.128, 0, 1.116))
    box = bpy.context.object
    box.scale = (0.186, 0.35, 0.025)
    box.rotation_euler.y = -0.91
    mod = cap.modifiers.new("Miter", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.object = box
    box.hide_render = True
    b = cap.modifiers.new("lip", "BEVEL")
    b.width = 0.004
    b.segments = 2
    sphere(X, 0, 1.225, 0.057, trim)


def loft(rows, mat=body):
    verts = []
    faces = []
    n = 14 if realtime else 32
    for j, (x, y, z, width, depth) in enumerate(rows):
        for i in range(n):
            a = 2 * pi * i / n
            verts.append((X + x + width * cos(a), y + depth * sin(a), z))
            if j:
                k = j * n + i
                l = j * n + (i + 1) % n
                faces.append((k - n, l - n, l, k))
    faces.append(tuple(range(n - 1, -1, -1)))
    faces.append(tuple(range(len(verts) - n, len(verts))))
    return mesh(verts, faces, mat, True, None, 2)


def knight():
    base(0.935)
    collar(0.28, 0.262)
    # chest, arched neck, head
    loft(
        [
            (0, 0, 0.27, 0.23, 0.18),
            (0, 0, 0.302, 0.273, 0.217),
            (-0.007, 0, 0.354, 0.293, 0.218),
            (-0.037, 0, 0.457, 0.27, 0.19),
            (-0.074, 0, 0.562, 0.219, 0.161),
            (-0.062, 0, 0.685, 0.199, 0.14),
            (-0.027, 0, 0.753, 0.19, 0.144),
            (0.017, 0, 0.83, 0.218, 0.158),
            (0.027, 0, 0.934, 0.214, 0.158),
            (0.027, 0, 1.025, 0.182, 0.146),
            (0.034, 0, 1.101, 0.12, 0.11),
            (0.048, 0, 1.142, 0.065, 0.069),
            (0.05, 0, 1.15, 0.012, 0.016),
        ]
    )
    # nose
    loft(
        [
            (0.33, 0, 0.655, 0.038, 0.036),
            (0.325, 0, 0.672, 0.069, 0.069),
            (0.335, 0, 0.733, 0.092, 0.095),
            (0.322, 0, 0.799, 0.103, 0.11),
            (0.233, 0, 0.858, 0.148, 0.113),
            (0.155, 0, 0.982, 0.139, 0.133),
            (0.127, 0, 1.044, 0.125, 0.12),
            (0.08, 0, 1.09, 0.065, 0.079),
        ]
    )
    for side in [-1, 1]:
        loft(
            [
                (0.058, side * 0.081, 1.04, 0.095, 0.056),
                (0.042, side * 0.087, 1.124, 0.066, 0.049),
                (0.063, side * 0.094, 1.178, 0.041, 0.028),
                (0.074, side * 0.096, 1.25, 0.008, 0.006),
            ]
        )
        sphere(X + 0.162, side * 0.129, 0.984, 0.028, rim, (1, 0.54, 0.83))
        sphere(X + 0.369, side * 0.089, 0.782, 0.024, detail, (0.85, 0.5, 1.2))
        sphere(X + 0.066, side * 0.102, 0.87, 0.1, body, (1, 0.62, 1.153))
    # crest and mane
    loft(
        [
            (-0.248, 0, 0.36, 0.09, 0.063),
            (-0.251, 0, 0.548, 0.09, 0.104),
            (-0.218, 0, 0.785, 0.103, 0.102),
            (-0.169, 0, 0.996, 0.099, 0.104),
            (-0.09, 0, 1.12, 0.098, 0.09),
            (-0.019, 0, 1.144, 0.058, 0.067),
            (0.041, 0, 1.155, 0.033, 0.029),
        ]
    )
    for i in range(8):
        a = i / 8
        x = -0.25 + 0.18 * a**2
        z = 0.55 + 0.57 * a
        loft(
            [
                (x - 0.125 + 0.04 * a, 0, z - 0.154 + 0.048 * a, 0.01, 0.019),
                (x - 0.069, 0, z - 0.047, 0.048, 0.109),
                (x - 0.035, 0, z, 0.063, 0.121),
                (x + 0.028, 0, z + 0.06, 0.051, 0.086),
                (x + 0.07, 0, z + 0.065, 0.037, 0.05),
            ],
            trim if i in [2, 6] else body,
        )


for i, shape in enumerate([pawn, knight, bishop, rook, queen, king]):
    X = 0 if realtime else i - 2.5
    previous = set(s.objects)
    shape()
    if realtime:
        # Keep one indexed mesh per piece. Three mask channels identify
        # luminous bands, turned metal trim and dark eye/nose details.
        parts = [o for o in s.objects if o not in previous and not o.hide_render]
        bpy.ops.object.select_all(action="DESELECT")
        for obj in parts:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = parts[0]
        bpy.ops.object.convert(target="MESH")
        for obj in parts:
            mat = obj.data.materials[0]
            mask = (float(mat == rim), float(mat == trim), float(mat == detail), 1.0)
            obj.data.materials.clear()
            colors = obj.data.color_attributes.new(name="Color", type="BYTE_COLOR", domain="POINT")
            colors.data.foreach_set("color", list(mask) * len(colors.data))
        bpy.ops.object.join()
        merged = bpy.context.object
        merged.name = shape.__name__
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        print("Mesh", merged.name, len(merged.data.vertices))


def settype(mode, c, accent):
    surface(detail, "0c1023")
    if mode == "neon":
        surface(body, c, 0.51, 0.072, 0.94, 0.024, 0.31)
        surface(trim, accent, 0.52, 0.093, 0.69, 0.08, 0.29)
        surface(rim, accent, 0.12, 0.1, 0, 3.8, 1)
    if mode == "lume":
        surface(body, c, 0.15, 0.21, 0.15, 0.77, 0.36)
        surface(trim, accent, 0.3, 0.15, 0, 1.1, 0.6)
        surface(rim, accent, 0.2, 0.15, 0, 3)
    if mode == "glass":
        surface(body, c, 0.22, 0.056, 0.95, 0.025, 0.16, 0.46)
        surface(trim, accent, 0.46, 0.09, 0.3, 0.016, 0.15)
        surface(rim, c, 0.18, 0.06, 0.62, 0.08, 0.32)
    if mode == "ice":
        surface(body, c, 0.24, 0.205, 0.46, 0.03, 0.43, 0.6)
        surface(trim, accent, 0.41, 0.155, 0.35, 0.06, 0.19)
        surface(rim, accent, 0.4, 0.135, 0.3, 0.15, 0.35)
    if mode == "classic":
        surface(body, c, 0.34, 0.245, 0.09, 0.019, 0.011, 0.13)
        surface(trim, accent, 0.64, 0.21, 0, 0.02, 0.03)
        surface(rim, accent, 0.65, 0.25)
    if mode == "jewel":
        surface(body, c, 0.71, 0.153, 0.12, 0.028, 0.034, 0.42)
        surface(trim, accent, 0.78, 0.12, 0, 0.056, 0.021)
        surface(rim, accent, 0.77, 0.153)


configs = {
    "cyan": ("neon", "00beed", "49ffff"),
    "pink": ("neon", "e30565", "ff5b9b"),
    "jade": ("lume", "02ffb9", "4cffe2"),
    "ruby": ("lume", "ff0928", "ff5636"),
    "amber": ("glass", "ffa825", "ffbb51"),
    "sapphire": ("glass", "2865e1", "689dff"),
    "clear": ("glass", "f6f8ff", "ffffff"),
    "onyx": ("glass", "2b2b35", "74747a"),
    "glacier": ("ice", "cffaff", "d4ffff"),
    "cobalt": ("ice", "1357b9", "4eaeff"),
    "gold": ("jewel", "ffb944", "ffed9f"),
    "violet": ("jewel", "6316a5", "ffbd52"),
    "ivory": ("classic", "ffebbd", "d89c53"),
    "ebony": ("classic", "2a1112", "af6131"),
    "porcelain": ("classic", "eeeeef", "eccb87"),
    "slate": ("classic", "15243c", "7f8ba1"),
}
if realtime:
    target = output.parent / "models" / "neon.glb"
    target.parent.mkdir(exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(target),
        export_format="GLB",
        use_renderable=True,
        export_materials="NONE",
        export_vertex_color="ACTIVE",
        export_texcoords=False,
        export_cameras=False,
        export_lights=False,
        export_yup=True,
    )

for name in [] if realtime else names or configs:
    s.cycles.samples = 64 if name in ["cyan", "pink", "clear", "amber"] else 36
    settype(*configs[name])
    s.render.filepath = str(output / (name + ".webp"))
    bpy.ops.render.render(write_still=True)
