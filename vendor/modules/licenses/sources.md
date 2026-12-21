# Dependency notices

The npm releases are pinned in the Acropolis vendor build lockfile.

- Three.js 0.187.0, three-mesh-bvh 0.9.18 and three-gpu-pathtracer 0.0.28 use MIT. The Acropolis BVH module worker imports the shared Three.js and three-mesh-bvh chunks.
- postprocessing 6.39.6 uses its bundled Zlib license and was re-bundled and minified by Acropolis. Its SMAA area and search textures are embedded in the JavaScript.
- n8ao 2.1.0 declares CC0 in its published README and includes the CC0 legal text in LICENSE. The same package's metadata lists ISC. See the [upstream project](https://github.com/N8python/n8ao).
- meshoptimizer 0.25.0 is used for path tracing. Three.js ships the meshoptimizer 1.1 decoder and simplifier used by the site. All are MIT, copyright Arseny Kapoulkine, 2016–2026.
- fflate 0.8.3, ktx-parse and zstddec are taken from the Three.js 0.187.0 addon tree. Their MIT notices and the [Zstandard BSD license](https://github.com/facebook/zstd/blob/v1.5.7/LICENSE) accompany the bundle.
- Basis Universal is copied from the Three.js 0.187.0 addon tree. Its wrapper and WebAssembly binary are accompanied by the [upstream Apache-2.0 license](https://github.com/BinomialLLC/basis_universal/blob/master/LICENSE) in the Basis directory.
- Arimo and Fira Sans Latin normal weight 400 are provided by [Fontsource Arimo 5.3.1](https://www.npmjs.com/package/@fontsource/arimo/v/5.3.1) and [Fontsource Fira Sans 5.3.1](https://www.npmjs.com/package/@fontsource/fira-sans/v/5.3.1). Each font has its SIL Open Font License in the fonts directory.
