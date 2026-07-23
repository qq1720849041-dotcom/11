# Interactive vehicle model

The optional WebGL garage currently uses **Toy Car** from the Khronos Group glTF Sample Assets repository.

- Source: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar
- Authors: Guido Odendahl (initial model), Eric Chadwick (extensions and scene composition)
- License: CC0 1.0 Universal
- Local file: `toy-car.glb`

The asset is retained because a materially more realistic, unbranded 1980–1990s coupe with clearly separated body, wheel, glass, lighting and interior meshes could not be verified with an equally clear license and a reasonable web payload. The cinematic static vehicle artwork remains the default presentation; this GLB is an explicitly optional interaction mode.

Paint overrides are limited to explicitly named body materials. This legacy model exposes a combined `ToyCar` material, so its original PBR roughness, metalness and texture channels are preserved while only the base tint changes. Unrecognized materials remain untouched.
