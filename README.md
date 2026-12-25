# lof9x

The personal site of **Warith Al-Awadi** (وارث محمد العوادي), university lecturer and software developer at Al-Najaf Engineering Technical College.

**Live:** [Arabic](https://warithh.github.io/lof9x/) · [English](https://warithh.github.io/lof9x/en/)

![The home page](assets/og/og-en.png)

## What is inside

- 18 projects, each with its own page: the problem, what it does, and how it is built.
- An AI hub: weekly picks, dated releases with their sources, and a searchable tools directory.
- A CV that prints to PDF, case studies, and articles in both languages.
- Light and dark themes, phone and desktop layouts, and offline reading after the first visit.

## Editing

Every page is static and generated from the files in `data/` and `blog/`. There is nothing to install beyond Node.js.

```
node scripts/build-site.mjs
python scripts/build-feed.py
```

| File | Holds |
| --- | --- |
| `data/site-projects.json` | The projects, in Arabic and English |
| `data/updates.json`, `data/now.json`, `data/tools.json` | The AI hub |
| `data/cv.json`, `data/cases.json`, `data/ideas.json` | CV, case studies and planned ideas |
| `scripts/build-site.mjs` | Page templates and the home page text |
| `assets/site.css`, `assets/site.js` | Design and behaviour |

After changing `site.css` or `site.js`, raise `V` in `build-site.mjs` and the cache name in `sw.js`.

`backend/` is an optional Node.js API and is not used by these pages.

## Fonts

[Rubik](https://github.com/googlefonts/rubik), under the SIL Open Font License (`assets/fonts/Rubik-OFL.txt`).
