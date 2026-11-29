# Changelog

All notable changes to the **M A N V E S H (`@mnvvshu`)** portfolio are documented in this file.

## [3.0.0] - 2026-11-29

### Changed
- The site is now a hall with four doors. Each door opens a room through an iris transition with a hand-lettered title card: About me, The gallery, Skills, Knock, knock.
- Style merges a sketchbook (paper grain, SVG wobble outlines, Patrick Hand and Cabin Sketch lettering, ballpoint-blue notes) with a playful desk (draggable name tiles, sticky notes, stamp, cursor ring, test-run scroll meter, dock).
- "Say hi" is replaced by a knock-knock desk: knock on the door, pick what brings you (hiring, collaborating, check my agent, just saying hi), edit a ready-made message and copy it. Nothing is sent from the page.

### Added
- About room: a notebook spread, a pinboard of notes and a story timeline with a paper plane. Optional `PROFILE` fields in `assets/rooms.js` (email, LinkedIn, X, website, location, education, status, interests, certificates) appear only when filled.
- Gallery room: a draggable 3D ring of the nine repos with arrow-key and tab support.
- Skills room: a keyboard of 32 skills, each tied to the repos that prove it, plus house rules, the language bar and the five-stage loop.

### Removed
- The work index list, sticker board and standalone sections, now folded into the rooms.
## [2.0.0] - 2026-11-29

### Changed
- Rebuilt the UI as "Field Lab": graph-paper bench, seven draggable letter tiles that spring back, sticky notes, a rubber stamp, a test-run scroll meter and a bench dock. Replaces the dark dashboard layout.
- New palette and type (Bricolage Grotesque, JetBrains Mono, Kalam). New three-layer tokens.
- Work is now a full-width index with a cursor-following preview and a case-study dialog with previous and next navigation.
- All repo facts and commands were re-checked against the READMEs: HydraHarness (7 Rust crates plus Python, `hydra brain|context|mutate`), ForgeQueue (outbox, XAUTOCLAIM, SSE, real sandbox limits), TorProxy (Job Objects, NEWNYM), wintuner and PotatoBoost.

### Added
- Proof bento (one real number per repo), an interactive five-stage loop, a language bar, draggable stickers, copy-to-clipboard commands from the READMEs, and a creation-date log (six repos in eight days).
- Boot screen (first visit per session, skipped for reduced motion), cursor ring on fine pointers, pause buttons on every looping visual.

### Removed
- Simulated CLI output and benchmark-style numbers that were not in the READMEs.
- The seeded canvas and theme toggle.
## [1.0.0] - 2026-11-29

### Added
- Built full engineering portfolio grounded in all 9 public repositories of `@mnvvshu` (`HydraHarness`, `DevOS`, `AutoForge`, `ForgeQueue`, `atelierMCP`, `TorProxy`, `solana-memecoin-scanner`, `wintuner`, and `PotatoBoost`).
- Implemented three-layer W3C Design Tokens (`assets/design-tokens.json` and `assets/design-tokens.css`) with high-contrast Dark and Light theme support.
- Added interactive System Topology & Agent Harness Workbench with live seeded vector-field canvas and accessible Pause/Play controls.
- Added semantic `<search>` repository explorer with language filtering, Same-Document View Transitions (`document.startViewTransition`), and programmatic focus management.
- Added native `<dialog closedby="any">` architecture deep-dive modals with scroll-chaining containment and cross-browser light-dismiss fallback.
- Added interactive CLI Stack Sandbox for testing `@mnvvshu` tool commands in the browser.


