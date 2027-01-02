# khuonglnguyen.github.io

Personal site of Khuong L. Nguyen, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

## Add a product

Create `src/content/products/<id>.md`, using `voz-reader.md` as the example, and put its square icon next to it (`icon: ./<id>.svg`). The home page lists the icon and name; everything else is on the app's own page, `/apps/<id>/`. The version, date, size and download link come from the latest release of the GitHub repo named in `repo`. `platform` is what the download runs on, and `comingSoon` lists platforms that are planned. Release details are read at build time and refreshed in the visitor's browser, so a new app release needs no change here.

If the app also has an Ubuntu package, describe it under `apt` (see below). `screens` lists screenshots shown under the description. `movie-torrent.md` uses both. `clip` is a portrait video shown next to the description, see `spidershot.md`; the file goes in `public/clips/`.

For an app whose repo is private, write `hosted: true` instead of `repo` and put its APK in `public/downloads/` as `<id>-1.2.3.apk`.

For an app that is not released yet, write `inDevelopment: true` instead of either. The page then says so and has no download button.

To release a new version of an app with a hosted APK, replace the APK with the new one (keep only one per app) and push. The page and `/downloads/<id>.json` take the version and size from the file. Installed apps read that JSON to offer the update, so its address and fields must stay the same, and every APK must be signed with the same key.

If the app also has a macOS version, put its disk image in `public/downloads/` as `<id>-macos-1.2.3.dmg` (keep only one per app) and describe it under `macos`, see `movie-torrent.md`.

To give a product its own artwork, add a component and list it under `art` in `src/components/Product.astro`.

## APT repository

`public/apt` is a signed APT repository for Ubuntu packages. To add or update one, build its `.deb` on the oldest Ubuntu version it should support, then run:

```bash
scripts/publish-apt.sh path/to/package.deb
```

Commit and push the result. The script signs with the key in the private R2 bucket `signing-keys`, folder `khuonglnguyen.github.io/`. Never replace that key: installed machines trust only `public/apt/key.asc` and would stop getting updates.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`. In the repository settings, Pages must use "GitHub Actions" as its source.
