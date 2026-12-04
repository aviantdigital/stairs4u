"""Build a thick floating tread with a 1/8 in round-over and dimension shape keys."""

import math
import os

import bmesh
import bpy
from mathutils import Vector

INCH = 0.0254
NOSE = 0.125
N_BACK = 4
N_TOP = 8
N_ARC = 10
N_FRONT = 6
N_BOTTOM = 8
EXPORT_PATH = r"c:\Users\malek\Downloads\stairs4u\public\models\tread.glb"


def profile(width_in: float, thick_in: float) -> list[tuple[float, float]]:
    """Cross-section in meters: Y is tread depth, Z is thickness. Back at Y=0."""
    width = width_in * INCH
    thick = thick_in * INCH
    radius = min(NOSE * INCH, thick * 0.45, width * 0.2)
    body = width - radius
    points: list[tuple[float, float]] = []

    for index in range(N_BACK):
        points.append((0.0, thick * index / N_BACK))

    for index in range(N_TOP):
        points.append((body * index / N_TOP, thick))

    for index in range(N_ARC):
        angle = (math.pi / 2) * (1 - index / (N_ARC - 1))
        points.append((body + math.cos(angle) * radius, thick - radius + math.sin(angle) * radius))

    for index in range(N_FRONT):
        z = (thick - radius) * (1 - (index + 1) / (N_FRONT + 1))
        points.append((width, z))

    points.append((width, 0.0))

    for index in range(N_BOTTOM):
        fraction = (index + 1) / (N_BOTTOM + 1)
        points.append((width * (1 - fraction), 0.0))

    return points


def positions(length_in: float, width_in: float, thick_in: float) -> list[tuple[float, float, float]]:
    section = profile(width_in, thick_in)
    length = length_in * INCH
    width = width_in * INCH
    coords: list[tuple[float, float, float]] = []
    for station in (0, 1):
        x = (station - 0.5) * length
        for y, z in section:
            coords.append((x, y - width * 0.5, z))
    return coords


def build_mesh(coords: list[tuple[float, float, float]]) -> bpy.types.Mesh:
    mesh = bpy.data.meshes.new("TreadMesh")
    bm = bmesh.new()
    verts = [bm.verts.new(co) for co in coords]
    bm.verts.ensure_lookup_table()
    count = len(coords) // 2

    for index in range(count):
        nxt = (index + 1) % count
        bm.faces.new((verts[index], verts[nxt], verts[count + nxt], verts[count + index]))

    bm.faces.new([verts[index] for index in range(count - 1, -1, -1)])
    bm.faces.new([verts[count + index] for index in range(count)])
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.validate()
    return mesh


def assign_uvs(mesh: bpy.types.Mesh, length_in: float, width_in: float) -> None:
    uv_layer = mesh.uv_layers.new(name="UVMap")
    length = length_in * INCH
    width = width_in * INCH
    for loop in mesh.loops:
        x, y, _z = mesh.vertices[loop.vertex_index].co
        uv_layer.data[loop.index].uv = (x / length + 0.5, y / width + 0.5)


def shade(obj: bpy.types.Object) -> str:
    before = len(obj.data.vertices)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    try:
        with bpy.context.temp_override(active_object=obj, selected_objects=[obj], object=obj):
            bpy.ops.object.shade_smooth_by_angle(angle=math.radians(32))
        mode = "by_angle"
    except Exception:
        with bpy.context.temp_override(active_object=obj, selected_objects=[obj], object=obj):
            bpy.ops.object.shade_smooth()
        mode = "smooth"
    after = len(obj.data.vertices)
    if after != before:
        return f"skipped-vertex-change-{before}-{after}"
    return mode


def export_glb(obj: bpy.types.Object, filepath: str) -> None:
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

    addon_utils = __import__("addon_utils")
    addon_utils.enable("io_scene_gltf2", default_set=True)

    rna_props = {prop.identifier for prop in bpy.ops.export_scene.gltf.get_rna_type().properties}
    kwargs = {
        "filepath": filepath,
        "export_format": "GLB",
        "use_selection": True,
        "export_apply": False,
        "export_morph": True,
        "export_morph_normal": False,
        "export_materials": "EXPORT",
        "export_yup": True,
        "export_cameras": False,
        "export_lights": False,
        "export_texcoords": True,
        "export_normals": True,
    }
    filtered = {key: value for key, value in kwargs.items() if key in rna_props or key == "filepath"}
    bpy.ops.export_scene.gltf(**filtered)


def clear_scene() -> None:
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)


def main() -> dict:
    clear_scene()
    basis = positions(36, 10.5, 1.5)
    mesh = build_mesh(basis)
    assign_uvs(mesh, 36, 10.5)

    material = bpy.data.materials.new("Tread")
    material.use_nodes = True
    principled = material.node_tree.nodes.get("Principled BSDF")
    if principled:
        principled.inputs["Base Color"].default_value = (0.78, 0.67, 0.52, 1.0)
        principled.inputs["Roughness"].default_value = 0.46
    mesh.materials.append(material)

    obj = bpy.data.objects.new("Tread", mesh)
    bpy.context.collection.objects.link(obj)
    shade_mode = shade(obj)

    obj.shape_key_add(name="Basis", from_mix=False)
    keys = {
        "length": positions(60, 10.5, 1.5),
        "width": positions(36, 12.5, 1.5),
        "thickness": positions(36, 10.5, 6),
    }
    for name, coords in keys.items():
        if len(coords) != len(mesh.vertices):
            raise RuntimeError(f"{name} vertex count {len(coords)} != {len(mesh.vertices)}")
        block = obj.shape_key_add(name=name, from_mix=False)
        for index, co in enumerate(coords):
            block.data[index].co = Vector(co)
        block.value = 0.0

    light_data = bpy.data.lights.new("Key", "AREA")
    light_data.energy = 250
    light_data.size = 1.2
    key = bpy.data.objects.new("Key", light_data)
    key.location = (0.9, -0.8, 1.1)
    bpy.context.collection.objects.link(key)

    fill_data = bpy.data.lights.new("Fill", "AREA")
    fill_data.energy = 80
    fill_data.size = 1.4
    fill = bpy.data.objects.new("Fill", fill_data)
    fill.location = (-0.8, 0.4, 0.5)
    bpy.context.collection.objects.link(fill)

    camera_data = bpy.data.cameras.new("Camera")
    camera_data.lens = 60
    camera = bpy.data.objects.new("Camera", camera_data)
    bpy.context.collection.objects.link(camera)
    camera.location = (0.72, -0.62, 0.34)
    direction = Vector((0.0, 0.0, 0.02)) - camera.location
    camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = camera

    world = bpy.context.scene.world or bpy.data.worlds.new("Studio")
    bpy.context.scene.world = world
    world.use_nodes = True
    background = world.node_tree.nodes.get("Background")
    if background:
        background.inputs[0].default_value = (0.07, 0.075, 0.085, 1.0)
        background.inputs[1].default_value = 0.35

    export_glb(obj, EXPORT_PATH)
    size = os.path.getsize(EXPORT_PATH)
    return {
        "path": EXPORT_PATH,
        "bytes": size,
        "vertices": len(mesh.vertices),
        "shape_keys": [block.name for block in obj.data.shape_keys.key_blocks],
        "shade": shade_mode,
    }


result = main()
