# Kabitha P — Portfolio

A responsive React + Vite portfolio prepared for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository and upload/push the complete contents of this folder to the `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. The included `.github/workflows/deploy.yml` builds the site and deploys the `dist` folder on every push to `main`.

All personal images are stored in `public/images/`, and the resume is stored in `public/`. The Vite base is relative (`./`) so image and resume paths work on a GitHub Pages project URL.
