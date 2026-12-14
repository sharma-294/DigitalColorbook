# Folio Studio — Digital Coloring Book

An interactive digital coloring book web application featuring kid-friendly line-art illustrations, category & detail filters, precision color-fill, smooth zoom & pan (50%–400%), undo/redo history, curated palettes, local progress saving, and high-resolution PNG / SVG downloads.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repository is preconfigured with `base: './'` in `vite.config.ts` and includes `.github/workflows/deploy.yml` for automatic deployment:

1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` (or manual trigger in the **Actions** tab) automatically builds and deploys `dist/` to your GitHub Pages URL.
