> Shared guidance is now canonical in the [Module Library native SVG/CSS guide](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/native-svg-css.md). The original text below is retained as historical Idle World evidence, not competing universal instructions.

# Native SVG/CSS Game Graphics — Production Guide v1.0

Status: user-accepted production approach in Space Enterprise X03c-1, 2026-11-29. Audience: AI development agents working on lightweight browser games. This is a reusable implementation guide, not a new graphics editor or a human drawing tutorial.

## Goal
Produce recognizable, attractive, compact game artwork directly in browser-native SVG and CSS. Human describes and approves; AI constructs, integrates, inspects and refines. Function first. Keep game state and economics independent of visual implementation, but integrate artwork directly into functioning gameplay rather than requiring a separate prototype.

## Proven reference
Repository: https://github.com/ErikEhresman-ST1987/idle-world
Accepted source snapshot: https://github.com/ErikEhresman-ST1987/idle-world/tree/bd424d64a6e58d04319095d7e434988a5f417a7e/games/space-enterprise
Inspect index.html (inline SVG), style.css (scene layout, generation outlines and motion), game.js (ownership and generation binding). Research background: https://github.com/ErikEhresman-ST1987/sprite-factory/blob/main/AI-NATIVE-GRAPHICS-RESEARCH.md
X03b added five industrial facilities; X03c replaced 25 original facilities; X03c-1 restored localized animation. User reported graphics and animations looked amazing and economics worked fine. Advanced industrial gameplay accepted without additional verification by user. This is qualitative device feedback, not a controlled benchmark or independent rendered inspection. Reference-driven reconstruction and render/refine experiments from Sprite Factory remain separate research, not proven steps of this implementation.

## Construction recipe
1. Identify subject, purpose, intended on-screen size, viewpoint, palette and state variants. Use a reference when useful; never require the human to draw paths.
2. Design a recognizable silhouette and decompose into functional components. For a factory use roof, facade, machinery, windows, pipes and loading area; for a survey station use platform, mast and dish. Avoid generic rounded rectangles.
3. Build with layered SVG paths, ellipses, circles and groups. Space Enterprise uses viewBox="0 0 120 96", a shadow ellipse and projected platform, layered roof/front/side planes, world-specific colors, material gradients and bright functional accents. Use coherent projection and lighting. This coordinate system is an example, not mandatory.
4. Reuse structural motifs for related facilities but distinguish silhouettes and functional details. Keep SVG gradient IDs unique in the document (e.g. g-tidal). Use CSS for scene backgrounds, terrain, atmosphere and responsive placement.
5. Integrate with existing game state. Keep stable facility IDs, set hidden according to ownership, set data-generation from actual game progression. Graphics never determine production or purchase eligibility. Avoid recreating artwork on each income tick.
6. Animate individual SVG groups or paths, not entire buildings. Preserve original geometry and stationary structure. Use CSS keyframes, explicit transform origins for rotation, opacity for lights and stroke-dashoffset for flow. Use restrained motion and honor prefers-reduced-motion. Verify all replaced animations; a previous SVG replacement removed old CSS pseudo-element animations until X03c-1.
7. Render and inspect at actual game size, including mobile portrait and split-screen. If unable to render, state that limitation and request targeted device feedback. Iterate without modifying unrelated gameplay.

## Minimal implementation pattern
```html
<div id="building-turbine" class="facility-art" data-generation="automated">
  <svg viewBox="0 0 120 96" aria-hidden="true">
    <ellipse cx="60" cy="85" rx="45" ry="7" fill="#172331" opacity=".4"/>
    <path d="M15 76 35 62H85L105 76 85 88H35Z" fill="#62788b"/>
    <path d="M60 70V35" stroke="#aebdca" stroke-width="7"/>
    <circle cx="60" cy="35" r="27" fill="#344657" stroke="#aebdca" stroke-width="4"/>
    <g class="motion-spin" fill="#aebdca">
      <path d="M60 35 52 11 65 12 66 30Z"/>
      <path d="M60 35 84 39 76 50 61 41Z"/>
      <path d="M60 35 44 55 37 43 54 33Z"/>
    </g>
    <circle cx="60" cy="35" r="6" fill="#8ce9e5"/>
  </svg>
</div>
```
```css
.facility-art svg {display:block;width:100%;height:auto;overflow:visible}
[data-generation=automated]{--tech:#7ee4c8}
[data-generation=advanced]{--tech:#8bbcff}
[data-generation=quantum]{--tech:#d9aaff}
.facility-art[data-generation=automated] svg,
.facility-art[data-generation=advanced] svg,
.facility-art[data-generation=quantum] svg {
 filter:drop-shadow(1px 0 0 var(--tech)) drop-shadow(-1px 0 0 var(--tech))
        drop-shadow(0 1px 0 var(--tech)) drop-shadow(0 -1px 0 var(--tech));
}
.motion-spin{transform-origin:60px 35px;animation:spin 5s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.motion-spin{animation:none}}
```
Example adapted from actual tidal facility; standalone illustrative snippet, not separately browser-tested. Original generation has no colored outline. Preserve a different project's established palette if applicable. SVG shadow can also receive the outline; inspect whether that is desirable.

## Animation vocabulary
- Drill: translateY a few SVG units, alternate.
- Survey dish: rotate about mast attachment, alternate.
- Turbine: continuous rotation around hub.
- Hoist: short vertical movement.
- Robot: localized repeated motion (current implementation scales a grouped arm assembly; more realistic joint motion is an optional refinement).
- Production lights: animate dash offset or opacity.
- Spacecraft: subtle vertical movement.
- Fallback beacon: pulse opacity when mechanical motion is not justified.
Keep motion meaningful, avoid excessive flashing, and test reduced-motion settings. Hidden scenes should not create unnecessary rendering work; profile if needed.

## Resource and verification guidance
No external graphics library, raster conversion, WebP export or 3D engine required for this method. Existing Sprite Factory raster and scene workflows remain useful for other artwork. Inline SVG is suitable for small scenes; use reusable symbols or separate files when duplication becomes costly. Current accepted snapshot contains 30 inline facility SVGs with 34687 characters of matched facility markup (not compressed transfer size or runtime memory). Measure UTF-8 bytes, compressed transfer and actual device performance for new projects; do not equate compact source with fast rendering. Avoid expensive filters and excessive animated nodes. Sprite Factory provisional resource targets are guidance, not mandatory thresholds.

Acceptance checklist: recognizable at game size; distinct functional silhouettes; coherent palette and depth; ownership and state colors correct; local motion and background motion work; reduced motion respected; no overlap/clipping on target screens; responsiveness acceptable; existing save and economic behavior unchanged. Record what was actually tested. Do not claim independent visual inspection or performance measurements without evidence.

## Cross-project instruction
Read this guide and inspect the accepted source snapshot before implementing native graphics. Apply the construction recipe to the project's actual subjects and visual style. Do not copy science-fiction architecture into unrelated settings. Keep existing gameplay and save logic intact. Ask for approval before adding libraries, a graphics editor, or a new asset pipeline. Use Sprite Factory research for further quality experiments, not as a prerequisite for using this proven approach.
