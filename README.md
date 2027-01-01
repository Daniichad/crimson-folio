# Daniel T. Catena — Portfolio

Personal portfolio for Daniel T. Catena, a developer and IT student in the Philippines.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## GitHub Pages

This repo is ready to host, but GitHub Pages still has to be turned on once in the GitHub UI:

1. Open [https://github.com/Daniichad/crimson-folio/settings/pages](https://github.com/Daniichad/crimson-folio/settings/pages)
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**
3. Set **Branch** to `main` and the folder to `/ (root)`
4. Click **Save**

After GitHub finishes the first deploy, the site is at:

`https://daniichad.github.io/crimson-folio/`

## Contents

- Hero, about, education, leadership, skills, projects, and contact
- Dark theme with crimson accents
- Scroll and hover animations, with reduced-motion support

## Project photos

Each project card has a photo container. Add screenshots to `assets/projects/` with these names:

- `gabay.jpg`
- `batcave.jpg`
- `econ-merse.jpg`
- `altura-bata.jpg`
- `financial-compass.jpg`

Until a file is there, the card keeps the gradient cover.
