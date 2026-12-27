# khuonglnguyen.github.io

Personal site of Khuong L. Nguyen, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

## Add a product

Create `src/content/products/<id>.md`, using `voz-reader.md` as the example. The version, date, size and download link come from the latest release of the GitHub repo named in `repo`. `platform` is what the download runs on, and `comingSoon` lists platforms that are planned. Release details are read at build time and refreshed in the visitor's browser, so a new app release needs no change here.

To give a product its own artwork, add a component and list it under `art` in `src/components/Product.astro`.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. In the repository settings, Pages must use "GitHub Actions" as its source.
