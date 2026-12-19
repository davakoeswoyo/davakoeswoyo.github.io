// Draws every project's share image (assets/share/<key>.jpg, 1200x630): its name and its main picture
// over the hero's light. LinkedIn, WhatsApp and the like show it when someone sends a project's link.
//
// Run it when a project is added, renamed or gets a new main picture, then rebuild the pages:
//     node tools/build-share-images.mjs            every project
//     node tools/build-share-images.mjs laia vr    only these
//     node tools/build-pages.mjs
// It needs Node and Chrome or Chromium. If it can't find one: CHROME=/path/to/chrome node tools/...

import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets/share");
// A picture that reads better small than the one at the top of the project's page, and which side of it to keep.
const PICTURES = {
    ar: ["assets/game-gallery/ar-story-builder/05-example-scene-assets.webp", "right"],
    naturalselection: ["assets/game-gallery/natural-selection/01-early-run.webp", "left"]
};

const sandbox = { window: {} };
sandbox.globalThis = sandbox.window;
vm.createContext(sandbox);
for (const file of ["js/portfolio-data.js", "js/project-view.js"]) {
    vm.runInContext(readFileSync(join(ROOT, file), "utf8"), sandbox, { filename: file });
}
const { work } = sandbox.window.portfolioData;
const { esc, domainOf, stageSrc, stageVisual } = sandbox.window.projectView(work, { page: true });

const chrome = [process.env.CHROME, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].filter(Boolean).find((bin) => {
    try { execFileSync(bin, ["--version"], { stdio: "ignore" }); return true; } catch { return false; }
});
if (!chrome) {
    console.error("No Chrome or Chromium found. Point to one with CHROME=/path/to/chrome.");
    process.exit(1);
}

function sheet(key, e) {
    const visual = stageVisual(key);
    const picture = visual ? "" : PICTURES[key]?.[0] || stageSrc(e);
    const side = PICTURES[key]?.[1] || "left";
    const framed = visual || picture;
    // Long names get smaller letters so they never take more than three lines.
    const longest = Math.max(...e.name.split(/\s+/).map((w) => w.length));
    const size = !framed ? 190 : longest > 10 || e.name.length > 24 ? 72 : e.name.length > 9 ? 84 : 124;
    return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<base href="${pathToFileURL(ROOT).href}/">
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="css/main.css">
<style>
    html, body { width: 1200px; height: 630px; min-height: 0; margin: 0; overflow: hidden; background: #0e0a15; }
    *, *::before, *::after { animation: none !important; transition: none !important; }
    .s { position: relative; width: 1200px; height: 630px; overflow: hidden; background: url("assets/light/light-landscape.webp") 50% 50% / cover no-repeat; }
    .s::before { content: ""; position: absolute; inset: 0;
        background: radial-gradient(ellipse 62% 62% at 18% 50%, rgba(14, 10, 21, 0.82), rgba(14, 10, 21, 0) 80%),
                    linear-gradient(90deg, rgba(14, 10, 21, 0.62) 0%, rgba(14, 10, 21, 0.34) 45%, rgba(14, 10, 21, 0) 80%); }
    .t { position: absolute; left: 64px; top: 64px; bottom: 108px; width: ${framed ? 452 : 1060}px; display: flex; flex-direction: column; justify-content: center; }
    .k { margin: 0 0 22px; font: 400 15px/1.6 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); text-shadow: 0 1px 2px rgba(14, 10, 21, 0.9); }
    .n { margin: 0; font: 400 ${size}px/0.98 var(--serif); letter-spacing: -0.025em; color: #fff; text-shadow: 0 2px 18px rgba(14, 10, 21, 0.6), 0 10px 70px rgba(14, 10, 21, 0.7); }
    .l { margin: 30px 0 0; max-width: 46ch; font: 400 21px/1.55 var(--mono); color: var(--ink); text-shadow: 0 1px 2px rgba(14, 10, 21, 0.9); }
    .b { position: absolute; left: 64px; bottom: 50px; margin: 0; font: 400 17px/1.4 var(--mono); color: var(--ink-2); text-shadow: 0 1px 2px rgba(14, 10, 21, 0.9); }
    .b b { font-weight: 500; color: #fff; }
    .f { position: absolute; left: 552px; top: 82px; width: 720px; border: 1px solid var(--line-2); border-radius: 16px; overflow: hidden; background: var(--surface); box-shadow: 0 30px 90px rgba(8, 4, 16, 0.75); }
    .f .bar { display: flex; align-items: center; gap: 8px; height: 42px; padding: 0 18px; font: 400 14px/1 var(--mono); color: var(--ink-2); }
    .f .bar i { width: 10px; height: 10px; border-radius: 50%; background: rgba(214, 202, 239, 0.22); }
    .f .bar span { margin-left: 12px; }
    /* The frame runs 72px off the right edge; a picture kept to the right stops at the edge instead. */
    .f img { display: block; width: ${side === "right" ? "648px" : "100%"}; height: 424px; object-fit: cover; object-position: top ${side}; }
    /* The home server has no screenshot: its list of services, without the details that would be too small. */
    .f .sys-lg { position: static; padding: 30px 100px 30px 30px; gap: 24px; font-size: 18px; }
    .f .sys-bar, .f .sys-lg .term em { display: none; }
    .f .sys-lg .term { gap: 13px; }
    .f .sys-lg .term div { grid-template-columns: 1.4em minmax(0, 1fr) minmax(0, 1fr); }
    .f .sys-lg .sys-note { font-size: 14px; }
</style></head>
<body><div class="s">
    <div class="t">
        <p class="k">${esc(String(e.type || "").replace(/ - /g, ", "))}</p>
        <p class="n">${esc(e.name)}</p>
        ${framed ? "" : `<p class="l">${e.oneLiner}</p>`}
    </div>
    ${framed ? `<div class="f"><div class="bar"><i></i><i></i><i></i><span>${esc(e.liveUrl ? domainOf(e.liveUrl) : e.name)}</span></div>${visual ? visual : `<img src="${esc(picture)}" alt="">`}</div>` : ""}
    <p class="b"><b>Dava Koeswoyo</b> &middot; davakoeswoyo.com</p>
</div></body></html>`;
}

const asked = process.argv.slice(2);
const unknown = asked.filter((k) => !work[k]?.caseStudy);
if (unknown.length) {
    console.error(`Not a project with a page: ${unknown.join(", ")}`);
    process.exit(1);
}
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "share-"));
try {
    for (const key of asked.length ? asked : Object.keys(work).filter((k) => work[k].caseStudy)) {
        const html = join(tmp, `${key}.html`);
        const file = join(OUT, `${key}.jpg`);
        writeFileSync(html, sheet(key, work[key]));
        execFileSync(chrome, ["--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1",
            `--user-data-dir=${join(tmp, "profile")}`, "--window-size=1200,630", "--virtual-time-budget=4000", `--screenshot=${file}`, pathToFileURL(html).href], { stdio: "ignore" });
        console.log(`assets/share/${key}.jpg  ${Math.round(statSync(file).size / 1024)} KB`);
    }
} finally {
    rmSync(tmp, { recursive: true, force: true });
}
