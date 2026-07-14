#!/usr/bin/env python3
"""Export public/che/source/che.blend meshes to a web-ready GLB."""

from __future__ import annotations

import json
import math
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / ".pydeps"))

from blender_asset_tracer.blendfile import BlendFile  # noqa: E402

BLEND = ROOT / "public" / "che" / "source" / "che.blend"
OUT = ROOT / "public" / "che" / "che.glb"
TEX_DIR = ROOT / "public" / "che" / "textures"

# Skip grease-pencil helper mesh
SKIP_MESHES = {b"MEGP_Layer_CUGP_Layer"}

MAT_TEXTURE = {
    "carroceria": "carroceria.jpeg",
    "chasis": "chasis.jpeg",
    "cristales": "cristales.jpeg",
    "ruedas": "ruedas.jpeg",
    "shadow": "shadow.jpeg",
    "interior": "chasis.jpeg",
    "light": None,
    "clouds": None,
}


def unpack_array(block, fmt: str, stride: int):
    data = block.raw_data()
    count = block.count
    out = []
    for i in range(count):
        out.append(struct.unpack_from("<" + fmt, data, i * stride))
    return out


def mat4_from_obmat(obmat):
    # Blender stores column-major 4x4 in obmat[16]
    m = list(obmat)
    return m  # already column-major flat


def export():
    bf = BlendFile(BLEND)

    # Map material address -> name
    mat_by_addr = {}
    for ma in bf.find_blocks_from_code(b"MA"):
        mat_by_addr[ma.addr_old] = ma.id_name.decode().replace("MA", "", 1)

    meshes = []
    accessors = []
    buffer_views = []
    bin_blob = bytearray()
    materials = []
    mat_index_by_name: dict[str, int] = {}
    images = []
    textures = []
    image_index_by_file: dict[str, int] = {}

    def add_material(name: str) -> int:
        if name in mat_index_by_name:
            return mat_index_by_name[name]
        tex_file = MAT_TEXTURE.get(name)
        base_color = [0.7, 0.7, 0.7, 1.0]
        pbr = {
            "baseColorFactor": base_color,
            "metallicFactor": 0.15,
            "roughnessFactor": 0.55,
        }
        extras = {"name": name}
        if name == "cristales":
            pbr = {
                "baseColorFactor": [0.75, 0.8, 0.85, 0.35],
                "metallicFactor": 0.0,
                "roughnessFactor": 0.1,
            }
            extras["alphaMode"] = "BLEND"
        if name == "shadow":
            pbr = {
                "baseColorFactor": [0, 0, 0, 0.55],
                "metallicFactor": 0.0,
                "roughnessFactor": 1.0,
            }
            extras["alphaMode"] = "BLEND"
        if tex_file and (TEX_DIR / tex_file).exists():
            if tex_file not in image_index_by_file:
                image_index_by_file[tex_file] = len(images)
                images.append({"uri": f"textures/{tex_file}"})
                textures.append({"source": image_index_by_file[tex_file]})
            pbr["baseColorTexture"] = {"index": image_index_by_file[tex_file]}
            if name not in ("cristales", "shadow"):
                pbr["baseColorFactor"] = [1, 1, 1, 1]

        mat = {
            "name": name,
            "pbrMetallicRoughness": pbr,
        }
        if extras.get("alphaMode"):
            mat["alphaMode"] = extras["alphaMode"]
            mat["doubleSided"] = True
        idx = len(materials)
        materials.append(mat)
        mat_index_by_name[name] = idx
        return idx

    def push_f32(arr) -> tuple[int, int]:
        """Returns (bufferViewIndex, byteOffset in bin)."""
        # align to 4
        while len(bin_blob) % 4:
            bin_blob.append(0)
        offset = len(bin_blob)
        bin_blob.extend(arr)
        bv = len(buffer_views)
        buffer_views.append(
            {
                "buffer": 0,
                "byteOffset": offset,
                "byteLength": len(arr),
            }
        )
        return bv, offset

    # Build object list with transforms linked to mesh data addr
    objects = []
    for ob in bf.find_blocks_from_code(b"OB"):
        data_ptr = ob.get(b"data")
        if not data_ptr:
            continue
        objects.append(
            {
                "name": ob.id_name.decode(),
                "data": data_ptr,
                "obmat": list(ob.get(b"obmat")),
            }
        )

    mesh_nodes = []

    for me in bf.find_blocks_from_code(b"ME"):
        if me.id_name in SKIP_MESHES:
            continue
        name = me.id_name.decode()
        totvert = me.get(b"totvert")
        totloop = me.get(b"totloop")
        totpoly = me.get(b"totpoly")
        if totvert < 3 or totpoly < 1:
            continue

        mvert = bf.dereference_pointer(me.get(b"mvert"))
        mloop = bf.dereference_pointer(me.get(b"mloop"))
        mpoly = bf.dereference_pointer(me.get(b"mpoly"))
        mloopuv_ptr = me.get(b"mloopuv")
        mloopuv = bf.dereference_pointer(mloopuv_ptr) if mloopuv_ptr else None

        verts = unpack_array(mvert, "fffhhhbb", 20)
        loops = unpack_array(mloop, "II", 8)
        polys = unpack_array(mpoly, "iihbb", 12)
        uvs = unpack_array(mloopuv, "ffi", 12) if mloopuv else None

        # Resolve materials used by this mesh
        mat_names: list[str] = []
        totcol = me.get(b"totcol") or 0
        mat_ptr = me.get(b"mat")
        if mat_ptr and totcol:
            try:
                # mat is array of pointers length totcol
                mat_block = bf.dereference_pointer(mat_ptr)
                # Sometimes it's a pointer array in DATA block
                raw = mat_block.raw_data()
                ptr_size = 8
                for i in range(min(totcol, len(raw) // ptr_size)):
                    (addr,) = struct.unpack_from("<Q", raw, i * ptr_size)
                    mat_names.append(mat_by_addr.get(addr, f"mat{i}"))
            except Exception:
                mat_names = ["carroceria"]
        if not mat_names:
            # heuristic from name
            mat_names = ["carroceria"]

        # Expand to triangle soup with UVs (unique per corner for UV correctness)
        positions = []
        normals = []
        texcoords = []
        indices_by_mat: dict[int, list[int]] = {}

        def ensure_mat_idx(poly_mat_nr: int) -> int:
            name_m = mat_names[poly_mat_nr] if 0 <= poly_mat_nr < len(mat_names) else mat_names[0]
            return add_material(name_m)

        for poly in polys:
            loopstart, tot, mat_nr, flag, _pad = poly
            if tot < 3:
                continue
            mi = ensure_mat_idx(mat_nr)
            indices_by_mat.setdefault(mi, [])

            # fan triangulate
            corner_ids = []
            for li in range(tot):
                loop = loops[loopstart + li]
                vi = loop[0]
                x, y, z, nx, ny, nz, _f, _bw = verts[vi]
                # Blender Z-up -> glTF Y-up
                positions.extend([x, z, -y])
                # normals are short -32768..32767
                scale = 1.0 / 32767.0
                nnx, nny, nnz = nx * scale, ny * scale, nz * scale
                normals.extend([nnx, nnz, -nny])
                if uvs:
                    u, v, _ = uvs[loopstart + li]
                    texcoords.extend([u, 1.0 - v])
                else:
                    texcoords.extend([0.0, 0.0])
                corner_ids.append(len(positions) // 3 - 1)

            for t in range(1, tot - 1):
                indices_by_mat[mi].extend([corner_ids[0], corner_ids[t], corner_ids[t + 1]])

        if not positions:
            continue

        # Find matching object transform
        obmat = None
        for ob in objects:
            if ob["data"] == me.addr_old:
                obmat = ob["obmat"]
                break
        if obmat is None:
            # identity + Y-up conversion handled in positions already for mesh space
            obmat = [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1]

        # Convert Blender obmat (column-major, Z-up) to glTF Y-up
        # Blender: X right, Y forward, Z up
        # glTF: X right, Y up, Z forward
        # Conversion: (x,y,z) -> (x,z,-y)
        bx = [obmat[0], obmat[1], obmat[2], obmat[3]]
        by = [obmat[4], obmat[5], obmat[6], obmat[7]]
        bz = [obmat[8], obmat[9], obmat[10], obmat[11]]
        bw = [obmat[12], obmat[13], obmat[14], obmat[15]]
        # new basis: X'=X, Y'=Z, Z'=-Y
        # columns become: Xx, Xz, -Xy | Yx,Yz,-Yy | Zx,Zz,-Zy | Wx,Wz,-Wy
        # Actually transforming matrix for Y-up: M' = C * M * C^-1 where C converts coords
        # Simpler: only convert translation and apply C to mesh (already done).
        # Apply rotation columns with same swap:
        def conv_col(c):
            return [c[0], c[2], -c[1], c[3]]

        m_gltf = conv_col(bx) + conv_col(by) + conv_col(bz) + conv_col(bw)

        # Pack buffers
        pos_bytes = struct.pack("<%sf" % len(positions), *positions)
        nor_bytes = struct.pack("<%sf" % len(normals), *normals)
        uv_bytes = struct.pack("<%sf" % len(texcoords), *texcoords)

        pos_min = [min(positions[i::3]) for i in range(3)]
        pos_max = [max(positions[i::3]) for i in range(3)]

        bv_pos, _ = push_f32(pos_bytes)
        bv_nor, _ = push_f32(nor_bytes)
        bv_uv, _ = push_f32(uv_bytes)

        acc_pos = len(accessors)
        accessors.append(
            {
                "bufferView": bv_pos,
                "componentType": 5126,
                "count": len(positions) // 3,
                "type": "VEC3",
                "min": pos_min,
                "max": pos_max,
            }
        )
        acc_nor = len(accessors)
        accessors.append(
            {
                "bufferView": bv_nor,
                "componentType": 5126,
                "count": len(normals) // 3,
                "type": "VEC3",
            }
        )
        acc_uv = len(accessors)
        accessors.append(
            {
                "bufferView": bv_uv,
                "componentType": 5126,
                "count": len(texcoords) // 2,
                "type": "VEC2",
            }
        )

        primitives = []
        for mi, idxs in indices_by_mat.items():
            if not idxs:
                continue
            # use uint32
            while len(bin_blob) % 4:
                bin_blob.append(0)
            off = len(bin_blob)
            idx_bytes = struct.pack("<%sI" % len(idxs), *idxs)
            bin_blob.extend(idx_bytes)
            bv_i = len(buffer_views)
            buffer_views.append(
                {"buffer": 0, "byteOffset": off, "byteLength": len(idx_bytes), "target": 34963}
            )
            acc_i = len(accessors)
            accessors.append(
                {
                    "bufferView": bv_i,
                    "componentType": 5125,
                    "count": len(idxs),
                    "type": "SCALAR",
                }
            )
            primitives.append(
                {
                    "attributes": {
                        "POSITION": acc_pos,
                        "NORMAL": acc_nor,
                        "TEXCOORD_0": acc_uv,
                    },
                    "indices": acc_i,
                    "material": mi,
                }
            )

        mesh_index = len(meshes)
        meshes.append({"name": name, "primitives": primitives})
        mesh_nodes.append({"name": name, "mesh": mesh_index, "matrix": m_gltf})
        print(f"exported {name}: {len(positions)//3} corners, {totpoly} polys, mats={mat_names}")

    bf.close()

    gltf = {
        "asset": {"version": "2.0", "generator": "che-blend-export"},
        "scene": 0,
        "scenes": [{"nodes": list(range(len(mesh_nodes)))}],
        "nodes": mesh_nodes,
        "meshes": meshes,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_blob)}],
        "materials": materials,
    }
    if images:
        gltf["images"] = images
        gltf["textures"] = textures

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4:
        json_bytes += b" "

    while len(bin_blob) % 4:
        bin_blob.append(0)

    total = 12 + 8 + len(json_bytes) + 8 + len(bin_blob)
    with open(OUT, "wb") as f:
        f.write(struct.pack("<4sII", b"glTF", 2, total))
        f.write(struct.pack("<I4s", len(json_bytes), b"JSON"))
        f.write(json_bytes)
        f.write(struct.pack("<I4s", len(bin_blob), b"BIN\x00"))
        f.write(bin_blob)

    print(f"Wrote {OUT} ({OUT.stat().st_size / 1024 / 1024:.2f} MB)")


if __name__ == "__main__":
    export()
