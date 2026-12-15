# CR09 — Restaurant environment architecture (CR09a)
Approved 2026-12-15. Operator screenshots CR08a: food acceptable, environments resemble computer interfaces; unused tablet space, shared checkerboard, generic controls. Goal: recognizable illustrated kitchens, not themed dashboards.

## Source-backed approach
Module Library main: graphics/START-HERE.md, native-svg-css.md, native-interactive-scenes.md, components/native-composition.md, materials.md, lighting.md, reference-informed-svg.md, modular-environments.md reviewed. Adopt Gold & Fortune side-view interior paint order (wall, window, directional light, shelf recesses, props, foreground counter/contact shadows), R01 material cues, R03 anchored local effects, NG-A01 functional silhouettes and coherent depth. Adapt smallest relevant source parts in CR09b; isolated research is not target verification. No new engine, raster pipeline or editor.

## Architecture
- Front-facing slightly elevated 2D kitchen; consistent light from upper left. Scene layers: wall/window, shelves and decor, equipment bodies, worktop, food and state indicators, semantic controls. Use existing HTML buttons as accessible interactive equipment surfaces, not invisible overlapping hotspots. Decorative SVG/CSS pointer-events none. Keep stable IDs, action handlers and keyboard access. Unique SVG paint IDs; static scenery mounted once; update only existing state-dependent food/indicators. No decorative JS loop.
- Restaurant-specific palette, materials and recognizable equipment. Breakfast: chrome/red/cream, griddle, toaster, coffee machine; lunch: grill, fryer, shake mixer; pizza: brick arches, wood, toppings; dim sum: bamboo, jade, steamers and teapot; cantina: ceramic tiles, grill, warmers. Food assets retained unless visual integration requires presentation-only adaptation.
- Tablet: exploit unused height for equipment depth and environment, keep order tickets and all core actions visible where practical. Phone: responsive reflow, no fixed-coordinate tiny controls or horizontal scrolling. Preserve touch sizes, text contrast and state cues. Reduced motion and pause behavior respected.
- Protected: recipes, timings, economy, tips, bonuses, purchases, storage keys, saved progress and action semantics. No changes to gameplay engine for visual work. Retain CR08a release as recovery baseline.
## Sequence
CR09b breakfast integrated visual slice; operator approval before CR09c lunch, then CR09d pizza, CR09e dim sum, CR09f cantina. Each is a meaningful complete environment, not isolated icon polishing.
## Verification gate per restaurant
Inspect actual render at tablet landscape and phone portrait; compare baseline; test start, all cooking states, collection, plate assembly, serve, pause, receipt, persistence, other restaurant regression and offline release. Check touch targets, clipping, unique SVG IDs, contrast, local motion and reduced motion. Measure added bytes and representative device responsiveness; do not infer performance from source size. User visual acceptance separate from technical checks.
CR09a is architecture only. No runtime changes or device tests. Next CR09b.
