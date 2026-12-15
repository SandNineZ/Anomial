# User-provided Animoia 1.1.0 SBOM

Original: `LOCAL_PROFILE/Downloads/animoia-1.1.0-sbom.json`. Local copy retained byte-for-byte. CycloneDX 1.6; generated 2026-09-21; 404 component records and 405 dependency records.

`comparison.json` maps all 22 direct dependencies from the installed root package manifest to their bundled package.json versions and SBOM records. All 22 agree. Key versions: Next 16.3.3, React/ReactDOM 19.2.4, Zustand 5.0.14, Mediabunny 1.53.0, MP4Box 2.4.1, Lucide React 1.17.0, Base UI React 1.5.0.

Use for identifying third-party code inside bundled chunks, selecting the matching upstream version if needed, and distinguishing vendor modules from application/mod logic. Keep the installed modified ASAR as the extraction baseline; the SBOM does not represent our modifications or replace actual packaged bytes.

This is a build-phase software bill of materials, not application source, source maps or a complete development lockfile. Electron/TypeScript/build tooling are not established by this inventory. SHA-512 dependency hashes are retained as supplied, not assumed to hash installed files. Scoped packages use group plus name; do not confuse @base-ui/react with react or @floating-ui/react-dom with react-dom.

Version comparisons only; no runtime execution, package installation or live app changes. Current mod archive SHA256 remains `58072718A6AD17B769641CF647CB48C9804344929D9D710A8BB2C43CE2824A1E`.
