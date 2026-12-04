# Stairs4U

Prototype shop for thick floating treads and five mono-stringer stairs. The tread range follows the species, thicknesses, and styles used by shops such as TF Stairs: 1.5 to 6 inch treads, a 1/8 in round-over, and Standard, Butcher Block, and Cascade faces.

```bash
npm install
npm run dev
```

The tread in `public/models/tread.glb` is built in Blender by `scripts/build_tread.py`. Length, width, and thickness are shape keys. Basis size is 36 x 10.5 x 1.5 in, with keys out to 60 in long, 12.5 in wide, and 6 in thick.

Wood photos and the studio light are CC0 assets from [Poly Haven](https://polyhaven.com/), stored in `public/textures/wood` and `public/hdr`.
