# mnvvshu.github.io

Portfolio of **Manvesh** ([@mnvvshu](https://github.com/mnvvshu)): a hall with four doors. Walk through About me, a 3D gallery of nine repos, a keyboard of skills, and a knock-knock message desk.

Live at **https://mnvvshu.github.io** once GitHub Pages is on (Settings, Pages, deploy from `main`, root folder).

## What is in it
- **The hall**: draggable name tiles and four hand-drawn doors. Each door opens its room with an iris transition and a title card.
- **About me**: notebook spread, pinboard, and a timeline built from the repos' creation dates.
- **The gallery**: a draggable 3D ring of the repos, one real number per repo, and the commands from each README.
- **Skills**: 32 keys, each tied to the repos that prove it, plus house rules and a five-stage pipeline.
- **Knock, knock**: pick what brings you, edit a ready-made message, copy it. Nothing is sent from the page.

Every fact and number comes from the GitHub API or a repo README.

## Run it
Static files, no build step.

```bash
npx serve .
```

or open `index.html` in a browser.

## Make it yours
Open `assets/rooms.js` and fill the `PROFILE` object at the top: email, LinkedIn, X, website, location, education, status, interests, certificates. Empty fields stay hidden.

## Structure
```
index.html
assets/
  design-tokens.css / .json   three-layer tokens (primitive, semantic, component)
  styles.css                  base, status bar, dock, shared components
  rooms.css                   hall, doors, transition, each room
  app.js                      data, art, loader, status bar, cursor, drag, dialog
  rooms.js                    doors, gallery, skills, knock desk, PROFILE
docs/                         art direction and brand notes
```

## Notes
- Fonts load from Google Fonts: Bricolage Grotesque, JetBrains Mono, Patrick Hand, Cabin Sketch.
- Respects `prefers-reduced-motion`: no boot screen, no transitions, looping visuals show a finished state.
- Inspired by the playful, tactile feel of other creative portfolios; all code and artwork here are original.
