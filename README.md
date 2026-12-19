# Portfolio

The site for davakoeswoyo.com: plain HTML, CSS and JavaScript, no build step for the homepage.

## Project pages

Every project also has its own page under `work/<project>/`, written from the project data so search
engines can read each case study. After changing `js/portfolio-data.js` or `js/project-view.js`, run:

```
node tools/build-pages.mjs
```

It rewrites `work/*/index.html`, `work/index.html` (which forwards to the homepage's work section) and
`sitemap.xml`. It needs only Node.

## Share images

`assets/share/<project>.jpg` is the picture LinkedIn, WhatsApp and others show for a project's link.
After adding or renaming a project, or changing its main picture, run this before the command above:

```
node tools/build-share-images.mjs
```

It needs Node and Chrome or Chromium. A project without one gets the homepage's share image.
