# Art direction â€” "Field Lab"

**Subject:** M A N V E S H (`@mnvvshu`), who builds the harness that checks AI coding agents and the sandboxes, queues and Windows tools around it.
**Audience:** recruiters, engineers and collaborators who open the site for 30 seconds.
**Job of the page:** make the work feel physical and verifiable, then send people to the repos.

## Idea
A lab bench, not a dashboard. Graph paper, tiles you can throw around, sticky notes, a rubber stamp. The page behaves like the author's habit: nothing is trusted until it has been poked. Scroll progress is drawn as a test run; the dock is a bench tool strip.

## Palette
| Name | Hex | Role |
| --- | --- | --- |
| Bench | `#e3e6dd` | page, graph paper |
| Ink | `#12140f` | text, borders, hard shadows |
| Stamp | `#d92d12` | the one loud colour (M tile, stamp, closing band) |
| Pass | `#0e7c43` | passing states |
| Highlighter | `#f6e34a` | row hover, notes |
| Mint / Sky / Peach | `#a6e8c6` / `#ace0ff` / `#ffbb92` | tile and art fields |
| Night | `#0e100c` | terminal and loop band |

No violet. No cream-and-terracotta pairing. The focus ring is blue (`#1f4fd8`) so it never disappears into a fill.

## Type
- **Bricolage Grotesque** (variable width and optical size): display and body. Names set at width 78â€“80 so they stay tall.
- **JetBrains Mono**: commands, labels, numbers.
- **Kalam**: handwritten notes only.

## Spending the boldness
One memorable object: seven draggable letter tiles that spring back when released. Everything else stays disciplined: hard 2px ink borders, one shadow style, one radius per role.

## Honesty rules
- Every number on the page comes from a repo README or the GitHub API.
- Commands are copied from READMEs. No invented output.
- Visuals that animate (test grid, queue lanes, Tor dots) are illustrations and are built from the real mechanisms the READMEs describe.


## v3: rooms
The page is a hall with four doors (About, Gallery, Skills, Knock). Doors are SVG with a rough-paper wobble filter; the transition is an iris plus a title card. Annotations are ballpoint blue, stamps are red, highlights are yellow. Personal details live in one PROFILE object in assets/rooms.js and render only when filled.
