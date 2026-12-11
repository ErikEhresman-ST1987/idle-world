# Cooking Rush — Foundation v0.1
Status: Proposed; awaiting explicit Foundation approval before implementation.
Authority: GOAL_BOX.md (approved 2026-12-11).
## Environment
idle-world/main; existing launcher links games/<id>/. Native HTML/CSS/ES modules/SVG, no runtime dependencies or server. Mobile Safari iPhone/iPad primary; responsive portrait and landscape. Offline after first successful online load, scoped service worker; no separate installation requirement.
## Ownership
index.html: semantic kitchen shell and launcher return. app.js: input routing, rendering and lifecycle. engine.js: authoritative shift state and validated transitions; injected elapsed time for deterministic tests. data.js: stable restaurant, recipe, station and difficulty definitions. graphics.js and styles.css: presentation, reusable SVG parts, local effects; never own cooking state. storage.js: durable progress only, isolated cooking-rush.progress key, schema 1 independent of release. sw.js: scoped shell cache with cooking-rush-specific prefix; never delete sibling caches.
Intent → engine validation → state transition → durable save when warranted → presentation. Restaurant definitions extend the existing engine; add mechanics only when required.
## Time and data
Use monotonic elapsed active time; pause on background/visibility loss, explicit resume; no offline cooking or customer loss while absent. Initial shift is transient; reload returns to shift selection, completed results persist once. No shared save keys. Validate schema and ranges before activation; preserve corrupt/newer raw data and surface errors, avoid overwriting until resolved. Portable backup/restore before meaningful long-term progression is released. Storage failure must be visible.
## Graphics and delivery
Use Module Library graphics/START-HERE.md, native-svg-css.md and relevant component recipes before production. Native material gradients, layered geometry and bounded local effects; semantic touch controls, reduced-motion support, no remote assets. Verify actual game-size appearance and device performance. Adapt Local JSON State and Offline App Shell only after inspecting source; scope cache cleanup to this game. Existing launcher modified only after entry exists; preserve sibling links and behavior.
## Acceptance and recovery
First meaningful slice: a linked playable practice shift with burger, drink, one order, cooking readiness/burn, assembly, serve, timer, pause and result/retry. Temporary simple native graphics explicitly not production acceptance. Verify timing boundaries, invalid actions, pause/background, correct/wrong service, restart, sibling links, mobile layout and offline reopen. Git commit checkpoint; rollback only game-specific changes and launcher addition. Production diner graphics and full menu follow later.
## Approval
Pending. Proposed practice slice combines foundation and minimal playable loop to avoid empty scaffolding; no changes to existing game behavior authorized.
