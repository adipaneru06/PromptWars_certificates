# PromptWars × CSSS — Certificate Generator

Client-side web app for generating and downloading **PromptWars × CSSS** Certificates of Participation (**31 Oct 2026 · MIT, Moradabad**). Everything runs locally in the browser with no backend, database, or external API calls.

## Features

- **In-Browser Canvas Rendering:** Draws participant names directly onto the native `3334 × 2500` template ([public/assets/certificate.jpg](public/assets/certificate.jpg)) using bundled **Google Sans Bold** (`@fontsource/google-sans`) and `document.fonts.load` so fonts never fall back.
- **Auto-Fit Typography & Validation:** Trims and collapses spaces, validates allowed characters (letters, spaces, `.`, `-`, `'`, 2–30 characters), and auto-shrinks long names to stay centered inside the divider line.
- **High-Res Exports:** Exports lossless full-resolution PNG (`PromptWars-CSSS-Certificate-<Name>.png`) and single-page landscape PDF (`PromptWars-CSSS-Certificate-<Name>.pdf`) via `jsPDF`.
- **Responsive Synthetic Dawn UI:** Tailored for desktop, tablet, and mobile viewports (`390px`+), with 16px touch-safe inputs and `prefers-reduced-motion` support.

## Local Development

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b && vite build` and outputs the static bundle into `dist/`.

## Static Deployment

Both [vercel.json](vercel.json) and [netlify.toml](netlify.toml) are pre-configured.

### Deploy to Vercel
- **CLI:**
  ```bash
  npm i -g vercel
  vercel --prod
  ```
- **Dashboard:** Import the repository in Vercel; it auto-detects Vite (`npm run build`, output directory `dist`).

### Deploy to Netlify
- **CLI:**
  ```bash
  npm i -g netlify-cli
  npm run build
  netlify deploy --prod --dir=dist
  ```
- **Dashboard:** Connect the repository in Netlify (`Build command: npm run build`, `Publish directory: dist`), or drag-and-drop the `dist/` folder after running `npm run build`.
