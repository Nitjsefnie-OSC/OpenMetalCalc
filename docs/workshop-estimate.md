# Worked workshop estimate (synthetic)

This beginner example estimates stock mass for a mock classroom workshop order. The dimensions, quantities and sample price are invented; they are not supplier specifications or a fabrication drawing.

## 1. Transcribe the dimensions

Open `OpenMetalCalc.html` locally, or open `index.html` with `core.js` and `app.js` beside it. No network connection is required. Use the following measured-size (not nominal designation) example:

| Stock shape | Dimensions | Pieces | Optional price per kg |
| --- | --- | ---: | ---: |
| Straight pipe | Outside diameter 50 mm, wall 3 mm, length per piece 0.8 m | 2 | 4.00 |
| Rectangular plate | Width 200 mm, length 150 mm, thickness 4 mm | 3 | 4.00 |
| Flat ring | Outside diameter 100 mm, bore 60 mm, thickness 5 mm, no bolt holes | 2 | Leave blank |

All three rows use **Carbon steel (typical)**, density **7.85 g/cm³**. This is an estimation value, not a certified grade-specific density. If a verified material data sheet specifies another value, enter it in Density.

Geometry inputs use millimetres, except **Length per piece (m)** for pipe. For example, 800 mm is 0.8 m; plate length stays in mm. Pieces is a positive whole number. The illustrative prices use one unspecified currency throughout.

## 2. Add each stock row

1. Choose **Pipe / tube**, pick **Custom OD and wall** in the NB / NPS reference selector, and enter its dimensions, Pieces and Optional price per kg. Review the live result (it updates as inputs change), confirm quantity 2 and weight about 5.564 kg, then click **Add to list**.
2. Choose **Plate / flat stock** and enter its dimensions, Pieces and price. Review quantity 3 and weight about 2.826 kg, then click **Add to list**.
3. Choose **Ring / flat flange**. Enter outside diameter, bore and thickness; set Bolt-hole count, Bolt-hole diameter and Bolt-circle diameter to 0. Enter Pieces 2 and leave the optional price blank. Review weight about 0.395 kg and click **Add to list**.

Check the result panel before adding each line. The list captures the current values when Add to list is pressed; changing calculator inputs does not edit existing list rows. To correct a row, remove it, then enter and add the corrected values. Do not add a line if the result shows an error.

## 3. Independently check the theoretical mass

Density 7.85 g/cm³ means a volume in mm³ multiplied by 7.85 and divided by 1,000,000 gives mass in kg.

- Pipe: cross-sectional area = π × wall × (outside diameter − wall) = π × 3 × 47 mm². Multiply by 800 mm, apply the density conversion, then multiply by 2 pieces: about **5.563635 kg**.
- Plate: volume per piece = 200 × 150 × 4 = 120,000 mm³. Apply the density conversion and multiply by 3: **2.826000 kg**.
- Ring: volume per piece = π/4 × (100² − 60²) × 5 mm³. Apply the density conversion and multiply by 2: about **0.394584 kg**.

## 4. Review and export the list

The Material list should show **3 lines · 7 pieces**, total **8.784 kg**, and estimated value **33.56 (2 priced lines; same currency assumed)**. The ring contributes mass but no price. The priced subtotal uses full-precision masses; the displayed and exported rounded line prices (22.25 and 11.30) may sum to 33.55 rather than the rounded subtotal. Similarly, rounded displayed masses may not sum exactly to the rounded total.

Click **Export CSV** to download `openmetalcalc-bom.csv`. Open it in a spreadsheet or text editor and verify the three rows, dimensions, density, piece quantities and mass:

| Shape | density_g_cm3 | pieces | theoretical_mass_kg | estimated_value |
| --- | ---: | ---: | ---: | ---: |
| Pipe / tube | 7.85 | 2 | 5.563635 | 22.25 |
| Plate / flat stock | 7.85 | 3 | 2.826000 | 11.30 |
| Ring / flat flange | 7.85 | 2 | 0.394584 | *(empty)* |

The CSV contains a dimensions column as well. It is a session-only list, so export before reloading or closing the app.

These are **ideal theoretical stock masses**, not measured weights, purchasing quantities or a fabrication specification. Actual mass can differ due to tolerances, exact density, welds, surface condition, machining and material allowances. Price excludes taxes, discounts, waste and fabrication charges; an empty price is not a zero-cost item. Check real drawings and supplier data before procurement or fabrication. This calculator does not establish pressure suitability, structural strength, safety or standards compliance.
