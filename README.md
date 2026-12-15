# StarOne — Parametric 3D Star & Frame Configurator

👉 **[Open Live Configurator](https://heernmeester.github.io/starone-configurator/)**

Interactive, 100% browser-based parametric CAD configurator for foldable 3D stars (**3–9 points**) with matching 3D-printable internal frames, instant **Binary STL** export, and **parametric OpenSCAD (`.scad`)** code generation.

## Features
- **Parametric Star Geometry:** Configure point count (`N = 3–9`), outer diameter (`140–700 mm`), valley ratio, total thickness (with **Auto 90°** helper), rib height, skin/rib thickness, and living-hinge thickness.
- **Exact Living-Hinge Unfolding:** Constant `0.30 mm` parallel hinge gap running cleanly all the way to the tip, with exact per-edge half-dihedral bevels so any thickness folds flush.
- **Internal Frame Hub (2× identical halves):**
  - **4-Corner Clip-Hub** (no glue or magnets needed, reinforced beams + arm cross-bridge with M3/M2.5/M4 screw holes)
  - **Magnet / Glue Hub** (automatically solves non-colliding magnet placement and adapts magnet size `Ø 6×3` → `5×2` → `4×2` → `3×1.5 mm` for compact stars)
  - **1-Arm Test-Arm Half x2** & **Loose Slide Clip** STL exports for quick fit calibration
- **Christmas Tree Topper Mount:** Place a tapered topper socket either **between 2 points** (automatically opens the hub bore and generates the matching **Tree-Notch Point x2** STL) or **replacing the bottom point**.
- **Parametric OpenSCAD Export (`.scad`):** Export a clean, fully parametric OpenSCAD file pre-filled with your current settings (or download [StarOne_Configurator.scad](StarOne_Configurator.scad) directly from this repo). Includes full **OpenSCAD Customizer** & **MakerWorld Parametric Model Maker** tabs with a `part` selector for all 6 models (`unfolded_point`, `unfolded_point_tree_notch`, `hub_half`, `test_arm_half`, `slide_clip`, and `assembled_preview`).
- **6 Languages:** English (default), Nederlands, Deutsch, Français, Español, Čeština.
- **100% Client-Side:** No backend, no external CAD libraries—all Binary STLs and `.scad` files are generated directly in your browser at exact millimeter scale.

## Usage
- **In your browser:** Open the live configurator via **GitHub Pages**, adjust the sliders, inspect the 3D Star, Frame Hub, or Unfolded Print Bed views, and click the export buttons to download print-ready **STL** files or a parametric **OpenSCAD (`.scad`)** file.
- **In OpenSCAD / MakerWorld:** Open [StarOne_Configurator.scad](StarOne_Configurator.scad) (or an exported `.scad` from the web app), pick a model under **Part to Generate** in the Customizer panel, adjust any dimensions, render (`F6`), and export to STL.

## Origin
In 2025 I used Fusion360 to create StarOne, a lighted 5 pointed star. The final assembly was a bit clumsy and not to my liking. In 2026 I drew a framework with magnets in Fusion360 to solve this problem. This worked perfectly. No messy glue-ups and instant good fit. 
However the non-LED version was not scalable anymore. As I am not a very good CAD user, and also not a good programmer I used an AI-agent to help me code a new frame, based on my original drawings. This is what you are looking at now.

## Printables App
- https://www.printables.com/app/VNdqb74

## Related Models (AI-free)
- [StarOne — Lighted Version on Printables](https://www.printables.com/model/1477320-starone-a-twinkle-twinkle-little-star)
- [StarOne — Non-lit Version on Printables](https://www.printables.com/model/1485492-starone-a-foldable-star)
- [StarTwo — Non-lit Version with internal magnet frame on Printables](https://www.printables.com/model/1955958-startwo-a-better-foldable-star) 
