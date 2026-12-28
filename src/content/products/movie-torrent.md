---
name: Movie Torrent
tagline: Find a torrent and download it in one app.
icon: ./movie-torrent.svg
repo: khuonglnguyen/torrent-rust
platform: Android
requires: Android 8.0 or later on a 64-bit ARM phone
also:
  platform: Ubuntu
  asset: .deb
  requires: Ubuntu 24.04 or later on a 64-bit PC
  source: https://github.com/khuonglnguyen/torrent-rust#build-and-run-on-ubuntu
order: 4
features:
  - title: Search and download together
    text: Search by keyword or category, sort by seeders, size or date, and start the download from the same list.
  - title: Know the film first
    text: Posters, rating, cast and a short description appear next to the torrent.
  - title: Downloads that resume
    text: Pause and continue any time. The list is kept when you close the app and reopen it.
  - title: Works in the background
    text: On Android, downloads keep running with progress in a notification, and new versions install from inside the app.
screens:
  - image: ./movie-torrent-search.png
    alt: "Movie Torrent on Ubuntu: a list of Blender open movies with posters, seeders, sizes and download buttons"
    caption: Search on Ubuntu, with a sample list of Blender's open movies
  - image: ./movie-torrent-downloads.png
    alt: "Movie Torrent on Ubuntu: the downloads tab with progress bars, speeds and time remaining"
    caption: Downloads on Ubuntu, with sample files
note: Search results come from The Pirate Bay, which this app is not affiliated with. Only download content you have the right to download; copyright law varies by country. The interface is in Vietnamese. Screenshots show open movies by the Blender Foundation and Blender Studio.
---

Movie Torrent is a native app for Ubuntu and Android that searches for films and downloads them without a separate torrent client. It is written in Rust, and [its source is on GitHub](https://github.com/khuonglnguyen/torrent-rust).
