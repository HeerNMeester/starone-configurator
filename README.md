# StarOne — Parametric 3D Star & Frame Configurator

👉 **[Open Live Configurator](https://heernmeester.github.io/starone-configurator/)**

Interactive, 100% browser-based parametric CAD configurator for foldable 3D stars (**3–9 points**) with matching 3D-printable internal frames, instant **Binary STL** export, and **parametric OpenSCAD (`.scad`)** code generation.

## Features
- **Parametric Star Geometry:** Configure point count (`N = 3–9`), outer diameter (`140–700 mm`), valley ratio, total thickness (with **Auto 90°** helper), rib height, skin/rib thickness (`0.8–2.0 mm`), and living-hinge thickness.
- **Stress-Free Living-Hinge Unfolding:** Centered symmetrically around `0°` so all 3 folds cross standard `45°` slicer first-layer lines, with an **adaptive per-fold parallel hinge gap** (auto-widened for sharp `< 90°` folds), exact per-edge half-dihedral bevels, and subtle inner-rim relief so any star thickness folds smoothly without pinching.
- **Internal Frame Hub (2× identical halves):**
  - **4-Corner Clip-Hub** (no glue or magnets needed, reinforced beams + arm cross-bridge with M3/M2.5/M4 screw holes; **Clip Slot Width** `1.50–4.50 mm` automatically tracks `2 × rib thickness` while preserving your calibration offset)
  - **Magnet / Glue Hub** (automatically solves non-colliding magnet placement and adapts magnet size `Ø 6×3` → `5×2` → `4×2` → `3×1.5 mm` for compact stars)
  - **1-Arm Test-Arm Half x2** & **Loose Slide Clip** STL exports for quick fit calibration
- **Light Patterns, Local Ribs & Central LED Finger *(Clip-Hub)*:**
  - **Clip-Zone Ribs Only:** Optional lightweight rib mode placing ribs (with 45° tapers) solely at the 4 clip gripping zones for minimal shadows and lower PLA usage—usable with or without a light pattern.
  - **Hidden 1-Layer Light Patterns (Lithophane / Diffusor):** Choose from 4 seamless built-in themes (**Snowflake Flurry**, **Christmas Icons**, **Christmas Angels & Stars**, **Starry Night**) or **upload your own PNG / JPG / SVG** (with auto background-polarity detection, contrast threshold, pattern scale `50–180%`, 2 front faces or all 4 faces, and Invert). Layer 1 (`0.20 mm`) stays 100% solid & textured; the inner wall is recessed with crisp **Iso-Cut Marching Triangles** (smooth curves + 90° vertical walls).
  - **Central LED Strip Finger:** Support-free flat strip tray (`5–12 mm`, default `10 mm`) with raised retaining rails and tip end-stop running flush across the hub ring slightly into the center (while preserving an open central cable bay) and extending `40–74%` into each point, with a live per-point and total strip-length calculator.
- **Hanging & Cable Options:** Unified menu for **Tip eyelet**, **Heavy-duty central hub eye (`Ø 6 mm`, 500–700 mm stars)**, or **Top-valley cord channel** (hang between 2 points), plus an optional compact **Type-B bottom-valley cable channel** (`2.5–6.0 mm` ID) with matching **Cable-Notch Point x2** STL.
- **Christmas Tree Topper Mount:** Place a tapered topper socket either **between 2 points** (automatically opens the hub bore and generates the matching **Tree-Notch Point x2** STL) or **replacing the bottom point**.
- **Parametric OpenSCAD Export (`.scad`):** Export a clean, fully parametric OpenSCAD file pre-filled with your current settings (or download [StarOne_Configurator.scad](StarOne_Configurator.scad) directly from this repo). Includes full **OpenSCAD Customizer** & **MakerWorld Parametric Model Maker** tabs with a `part` selector for all 6 models (`unfolded_point`, `unfolded_point_tree_notch`, `hub_half`, `test_arm_half`, `slide_clip`, and `assembled_preview`).
- **6 Languages & Print-Bed Fit Check:** English (default), Nederlands, Deutsch, Français, Español, Čeština, with live Prusa MINI+ / MK4 / CORE One / Bambu / Prusa XL bed-fit checks.
- **100% Client-Side:** No backend, no external CAD libraries—all Binary STLs and `.scad` files are generated directly in your browser at exact millimeter scale.

## Manual — Quick Start, Printing & Assembly

### 1. Configure & Export
1. Open the **[Live Configurator](https://heernmeester.github.io/starone-configurator/)** (or open `index.html` locally offline).
2. Pick a preset (or set **Number of points `N`**, **Outer diameter**, and click **Auto 90°** for balanced 90° fold corners).
3. Choose your **Frame type** (`4-Corner Clip-Hub` recommended; required for local ribs, light patterns, and central LED fingers).
4. *(Optional — Backlit Star)* Under **Light Pattern & Ribs**:
   - Set **Perimeter ribs** to **Clip-zone ribs only** to eliminate internal rib shadows.
   - Pick a built-in pattern or **Custom image upload (PNG / JPG / SVG)**, adjust **Pattern scale** and **2 vs 4 faces**, and inspect the live **3D Star** and **Unfolded Print Bed** previews.
   - Increase **Skin & rib thickness** to **`1.4–1.8 mm`** (in light-colored/white PLA) for crisp backlit contrast — **Clip slot width** automatically adjusts to match.
   - Enable **Central LED strip finger per arm** (`10 mm` default), check the live strip-length readout, and optionally enable the **Type-B bottom cable channel** under **Hanging & Cable**.
5. Download the required STLs:
   - **Star Point (unfolded STL):** print `N×` (or `(N−2)×` standard + `2×` **Notch Point** when using a valley tree topper or valley cord/cable channel; `(N−1)×` when replacing the bottom point with a tree topper).
   - **Frame Hub Half x2 (STL):** print `2×` identical halves flat on the bed.
   - *(Recommended first)* Print **Test-Arm Half x2** to verify your clip slot fit before printing the full hub.

### 2. Recommended Print Settings
- **Orientation:** All exported STLs are already oriented flat on `Z = 0`—**no supports required**.
- **Layer height:** `0.20 mm` (matches the default `0.20 mm` living-hinge / 1-layer pattern diffusor).
- **Build plate:** Textured, Satin, Carbon Fiber, or Holographic sheets transfer their pattern cleanly onto the outer surface of the star.
- **First layer:** Print as one continuous layer. Because the unfolded point is centered around `0°`, standard `45°` slicer first-layer lines cross all 3 living hinges safely without tearing.
- **Backlit patterns:** Use `0.4 mm` nozzle, light/warm-white PLA, and `1.4–1.8 mm` skin thickness so the `0.20 mm` recessed motifs glow sharply against the thicker background.

### 3. Assembly
1. **Hub assembly:** Place the two identical **Frame Hub Halves** back-to-back (`Z = 0` to `Z = 0`) and fasten them through the central ring screw holes (M3 screws/nuts by default).
2. **LED strip *(if enabled)*:** Peel and stick a `10 mm` LED strip along each central LED finger (sliding cleanly beneath the top-clip bridge and over the hub ring toward the center). Connect wires/JSTs in the open central cable bay and route the power cable out through the bottom **Type-B cable channel** (or hollow tree-topper bore).
3. **Fold & clip points:** Fold each printed star point gently along its 3 living-hinge lines, close the open seam, and slide the point onto a Clip-Hub arm until all 4 corner clips engage snugly. Repeat for all points!

### 4. OpenSCAD / MakerWorld & Local Testing
- **In OpenSCAD / MakerWorld:** Open [StarOne_Configurator.scad](StarOne_Configurator.scad) (or any exported `.scad` from the web app), choose a model under **Part to Generate** in the Customizer panel, adjust any parameters, render (`F6`), and export to STL.
- **Regression tests:** Run `node test_presets.js` to verify all presets, hanging/cable channels, light patterns, LED fingers, OpenSCAD export, and 6-language parity.

## Origin
In 2025 I used Fusion360 to create StarOne, a lighted 5 pointed star. The final assembly was a bit clumsy and not to my liking. In 2026 I drew a framework with magnets in Fusion360 to solve this problem. This worked perfectly. No messy glue-ups and instant good fit. 
However the non-LED version was not scalable anymore. As I am not a very good CAD user, and also not a good programmer I used an AI-agent to help me code a new frame, based on my original drawings. This is what you are looking at now.

## Printables App
- https://www.printables.com/app/VNdqb74

## Related Models (AI-free)
- [StarOne — Lighted Version on Printables](https://www.printables.com/model/1477320-starone-a-twinkle-twinkle-little-star)
- [StarOne — Non-lit Version on Printables](https://www.printables.com/model/1485492-starone-a-foldable-star)
- [StarTwo — Non-lit Version with internal magnet frame on Printables](https://www.printables.com/model/1955958-startwo-a-better-foldable-star) 
