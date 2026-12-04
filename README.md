# Amazon River — a field guide

A responsive, static travel blog about the Amazon River, built with HTML, CSS,
JavaScript, and SVG. It is designed to deploy directly to GitHub Pages.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.
There are no build steps or package dependencies.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository on every
push to `main`. In the repository's **Settings → Pages**, choose **GitHub
Actions** as the build and deployment source if Pages has not been enabled yet.
After the first successful workflow run, the site will be available at
`https://vicstyless.github.io/AmazonRiverBlog/`.

## Feedback and data

Visitor comments are saved in that visitor's browser using `localStorage`; they
are not shared with the site owner or other visitors. Contact inquiries can be
sent through the project's GitHub issue form. GitHub Pages serves static files
and cannot execute SQL, so `schema.sql` is an optional starting point for a
future database-backed version, not a live data store.

## Sources and media

The map is embedded from Google Maps. Photography is loaded from Unsplash; an
internet connection is required to display those images. Species and
conservation links point to external reference organizations.
