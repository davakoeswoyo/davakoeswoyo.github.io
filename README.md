# Portfolio

The site for davakoeswoyo.com: plain HTML, CSS and JavaScript, no build step for the homepage.

## Project pages

Every project also has its own page under `work/<project>/`, written from the project data so search
engines can read each case study. After changing `js/portfolio-data.js` or `js/project-view.js`, run:

```
node tools/build-pages.mjs
```

It rewrites `work/*/index.html` and `sitemap.xml`. It needs only Node.
