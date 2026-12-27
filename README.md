# HELPDESK website

Static marketing site in Georgian (`/`) and English (`/en/`). No dependencies; Node 18+ builds it.

    node build.mjs

The build writes `docs/`, which GitHub Pages serves from `main`. Commit `docs/` together with the source.

| To change | Edit |
|---|---|
| Product name, URL, phone, e-mail | `site.config.json` |
| Page copy, both languages | `src/content.mjs` |
| Updates list | `src/updates.json` |
| Styles and behaviour | `src/assets/site.css`, `src/assets/site.js` |
| Screenshots | `src/assets/img/<screen>-<ka or en>.webp` |

Screenshots show made-up companies and people. This repository is public: never add screenshots with client data.

The contact form has no backend. It opens a filled-in e-mail in the visitor's mail app.

FiraGO is used under the SIL Open Font License (`src/assets/fonts/FiraGO-LICENSE.txt`).
