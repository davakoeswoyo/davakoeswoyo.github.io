// Writes every project's own page (work/<key>/index.html) and sitemap.xml from js/portfolio-data.js.
// On the homepage a project opens over the page; these pages carry the same case study as real HTML,
// with their own title and description, so search engines can read and list each one.
//
// Run it after changing js/portfolio-data.js or js/project-view.js:
//     node tools/build-pages.mjs
// It needs only Node, nothing to install.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://davakoeswoyo.com/";
// Each project's own share image comes from tools/build-share-images.mjs; without one, the homepage's is used.
const shareOf = (key, e) => (existsSync(join(ROOT, "assets/share", `${key}.jpg`))
    ? { image: `${SITE}assets/share/${key}.jpg`, alt: `${e.name}, a project by Dava Koeswoyo` }
    : { image: `${SITE}assets/og-cover.jpg`, alt: "Dava Koeswoyo, web developer and systems builder" });

// Load the data and the page writer the same way the browser does: as scripts that fill in `window`.
const sandbox = { window: {} };
sandbox.globalThis = sandbox.window;
vm.createContext(sandbox);
for (const file of ["js/portfolio-data.js", "js/project-view.js"]) {
    vm.runInContext(readFileSync(join(ROOT, file), "utf8"), sandbox, { filename: file });
}
const { work } = sandbox.window.portfolioData;
const view = sandbox.window.projectView(work, { page: true });
const { esc, stageSrc } = view;

// The data's paths start at the site root; the pages sit two folders down.
const fromPage = (html) => html.replace(/(\s(?:src|href|poster|data-zoom|data-tall)=")assets\//g, "$1../../assets/");
const plain = (text = "") => String(text).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const typeOf = (e) => String(e.type || "").replace(/ - /g, ", ");

function page(key, e) {
    const url = `${SITE}work/${key}/`;
    const title = `${e.name} · ${typeOf(e)} | Dava Koeswoyo`;
    const description = plain(e.oneLiner);
    const stage = stageSrc(e);
    const share = shareOf(key, e);
    const data = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `${e.name} · ${typeOf(e)}`,
        description,
        url,
        ...(stage ? { image: SITE + stage } : {}),
        author: { "@type": "Person", name: "Dava Koeswoyo", url: SITE },
        isPartOf: { "@type": "WebSite", name: "Dava Koeswoyo", url: SITE }
    };
    return `<!DOCTYPE html>
<!-- Written by tools/build-pages.mjs from js/portfolio-data.js. Change the data, then run: node tools/build-pages.mjs -->
<html lang="en" data-project="${esc(key)}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="author" content="Dava Koeswoyo">
    <link rel="canonical" href="${url}">
    <meta name="theme-color" content="#0e0a15">

    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Dava Koeswoyo">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:image" content="${share.image}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(share.alt)}">
    <meta property="og:locale" content="en_US">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${share.image}">

    <link rel="icon" type="image/svg+xml" href="../../assets/favicon.svg">
    <link rel="preload" href="../../assets/fonts/hedvig-letters-serif-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="../../assets/fonts/martian-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
    ${stage ? `<link rel="preload" href="../../${esc(stage)}" as="image">\n    ` : ""}<link rel="stylesheet" href="../../css/fonts.css">
    <link rel="stylesheet" href="../../css/main.css">
    <script src="../../js/portfolio-data.js" defer></script>
    <script src="../../js/project-view.js" defer></script>
    <script src="../../js/main.js" defer></script>

    <script type="application/ld+json">
    ${JSON.stringify(data, null, 4).replace(/\n/g, "\n    ")}
    </script>
</head>
<body>
    <div class="po" id="po">
        <header class="po-bar">
            <a class="po-close" id="po-close" href="../../#work">&larr; All work</a>
            <span class="po-ctx" id="po-ctx">${esc(e.context || "")}</span>
            <nav class="po-toc" id="po-toc" aria-label="Sections of this project"></nav>
        </header>
        <div class="po-scroll" id="po-scroll">
            <main class="wrap po-in" id="po-in">
${fromPage(view.caseStudyOf(key, e))}
            </main>
        </div>
    </div>

    <div class="zoom" id="zoom" role="dialog" aria-modal="true" aria-labelledby="zoom-cap" hidden>
        <button class="zoom-close" id="zoom-close" type="button">Close</button>
        <img id="zoom-img" alt="">
        <p id="zoom-cap"></p>
    </div>
</body>
</html>
`;
}

// The bare /work/ address, for anyone who shortens a project's link: it goes straight to the homepage's work section.
const workIndex = `<!DOCTYPE html>
<!-- Written by tools/build-pages.mjs. -->
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Work | Dava Koeswoyo</title>
    <meta name="theme-color" content="#0e0a15">
    <link rel="canonical" href="${SITE}">
    <meta http-equiv="refresh" content="0; url=../#work">
    <script>location.replace("../#work");</script>
    <style>body { margin: 48px 24px; background: #0e0a15; color: #f6f2fb; font: 16px/1.6 monospace; } a { color: #c4b0ff; }</style>
</head>
<body>
    <main><h1>Work</h1><p><a href="../#work">See all of my work</a></p></main>
</body>
</html>
`;

const keys = Object.keys(work).filter((key) => work[key].caseStudy);
for (const key of keys) {
    const dir = join(ROOT, "work", key);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), page(key, work[key]));
}

writeFileSync(join(ROOT, "work", "index.html"), workIndex);

// Folders left over from a project that was renamed or removed are only reported, never deleted.
const workDir = join(ROOT, "work");
const stale = existsSync(workDir) ? readdirSync(workDir).filter((d) => d !== "index.html" && !keys.includes(d)) : [];

const today = new Date().toISOString().slice(0, 10);
const entry = (loc, priority) => `    <url>
        <loc>${loc}</loc>
        <lastmod>${today}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>${priority}</priority>
    </url>`;
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[entry(SITE, "1.0"), ...keys.map((k) => entry(`${SITE}work/${k}/`, "0.8"))].join("\n")}
</urlset>
`);

console.log(`Wrote ${keys.length} project pages, work/index.html and sitemap.xml (${keys.length + 1} addresses).`);
if (stale.length) console.log(`Not in the data any more, remove by hand if unwanted: work/${stale.join(", work/")}`);
