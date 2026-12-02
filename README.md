# Seamform WFC Studio

A standalone app for generating and editing voxel line tiles, assembling them with WFC, replacing lines with modelled geometry, and comparing approximate gravity responses.

## Launch

Install Node.js 20 or later and Git, then run:

```sh
git clone https://github.com/notprajwal1704/Seamform-WFC-Studio.git
cd Seamform-WFC-Studio
node app/curve-studio/serve.mjs
```

Open **http://127.0.0.1:5173/**. Keep the terminal open; Ctrl+C stops the server. No npm install or build step is needed. On Windows you can also double-click `Launch_WFC.bat`.

If port 5173 is already in use, stop the other local WFC server first.

## Workflow

1. **Generated tiles:** explore 9,696 layouts with valencies 2–4.
2. **Shortlisted tiles:** compare angular spacing and choose original, expanded or connectivity selections. Original tiles remain available.
3. **Create tile:** draw or move line endpoints and save custom tiles.
4. **WFC:** choose an optional tile pool, voxel size, grid, shape, connection angles, hierarchy and seed. Generate multiple distinct outcomes, inspect tile usage, or generate and rank their gravity responses in one click.
5. **Final modules:** assign imported Rhino mesh representations, OBJ, STL or GLTF geometry to tile types. Apply the solved cell positions and rotations while keeping connection templates. Compare generated forms.
6. **How it works:** inspect the tile construction, shortlisting and solver rules.
7. **Gravity & wobble:** automatically analyse the selected WFC centreline structure; start playback, apply a sideways push, and inspect movement or valency colours.

Use **Save WFC file** to export an exact setup and outcomes as JSON. Browser saves, imported models and local settings are not automatically included in Git. Use the Final modules save/export controls to preserve geometry assignments separately.

## Structural model

Gravity uses an approximate linear 3D beam model with welded rigid joints and restrained feet. It includes self-weight, axial/bending/torsional response and damped motion. The ranking selects the lowest simulated movement among the candidates under the same parameters. It does not establish load capacity or freestanding safety and does not simulate the imported solid geometry, buckling, yielding, ground contact or unanchored toppling.

## Checks

```sh
node tests/frame-physics.test.mjs
```

The analytic regression checks beam deflection, self-weight shortening, transient settling and an unsupported mechanism.

## Source

`app/curve-studio` contains the unified workspace and local server. `app/wfc-studio` contains the assembly, final-module and gravity viewports, workers and bundled rendering dependencies. The app does not require the older Seamform or WFC-Generation repositories to run.

Bundled third-party dependencies retain their own licence notices.
