# Simplified Survey Campaign Builder

Configure a survey campaign from **Content** and **Styling** tabs and watch a **live mobile preview** update on every keystroke (no save button, no refresh).

**Live demo:** _add your Vercel / Netlify URL here_

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Tech stack
React 18 · JavaScript (JSX) · Vite 5 · plain CSS · lottie-web (Lottie playback)

## Folder structure
```
src/
  App.jsx                  # shell: banner, nav, tabs, single config state
  store.js                 # default config, uid, getIn/setIn helpers
  schema.js                # declarative list of every styling control
  index.css
  components/
    ContentTab.jsx         # intro, dynamic questions/options, logic, thank-you
    StylingTab.jsx         # renders schema.js sections
    Field.jsx              # reusable input (color, number, select, toggle, align, file)
    Preview.jsx            # live phone preview (options, comments, CTA, cross, thank-you, media)
```

## How it works
One `cfg` object lives in `App`. Both tabs write to it with `set('path.to.value', v)`; `Preview` reads it, so changes show instantly. The Styling tab is generated from `schema.js`, so adding a control is one line.

## Features
- 1–20 questions, auto created/removed from the Introduction count
- Options: add, delete, minimum 2; additional-comments toggle; mock conditional logic (option → next / question / thank-you)
- Thank-you page toggle, media upload (PNG, JPG, JPEG, GIF, Lottie), CTA with redirect (close / URL / restart)
- Styling: appearance, backdrop, delay, title/subtitle, option layouts (radio, checkbox, filled, alternative), selected/unselected/comment boxes, CTA, cross button (4 styles + custom icon), thank-you page
- Export the config as JSON

## Deploy (Vercel)
Import the GitHub repo → framework preset **Vite** → Deploy. (Netlify: build `npm run build`, publish `dist`.)
