{
const { work = {} } = window.portfolioData || {};
const entries = Object.entries(work);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
const domainOf = (url = "") => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const firstImage = (e) => e.screens?.find((s) => s.image)?.image || e.preview?.screenshotUrl || "";
// Cards use a lighter, narrower capture of the full homepage; the project view uses full size.
const cardImage = (e) => e.preview?.screenshotUrl || firstImage(e);

// Projects without screenshots show how they work instead.
const VISUALS = {
    loom: `
        <div class="sys">
            <div class="flow"><span>Local read cache</span><i>&rarr;</i><span>Write queue</span><i>&rarr;</i><span>Supabase</span></div>
            <p>Works with no connection and reconciles when one returns.</p>
            <p class="sys-note">Web &middot; Desktop (Electron) &middot; Android (PWA)</p>
        </div>`,
    homeserver: `
        <div class="sys">
            <div class="term">
                <div><b>&#9679;</b><span>photo library</span><em>11,500 photos</em></div>
                <div><b>&#9679;</b><span>document archive</span><em>ok</em></div>
                <div><b>&#9679;</b><span>local LLM</span><em>ok</em></div>
                <div><b>&#9679;</b><span>health &amp; alerting</span><em>16 checks</em></div>
            </div>
            <p class="sys-note">Private to a Tailscale network, no open ports. Built and operated with Claude Code.</p>
        </div>`
};

/* ---------- cards ---------- */
function media(key, e) {
    const img = key === "ar" ? (e.heroImage || firstImage(e)) : cardImage(e);
    if (img) return `<img src="${esc(img)}" alt="" loading="lazy" decoding="async">`;
    if (VISUALS[key]) return VISUALS[key];
    if (e.heroHtml || e.preview?.html) return `<div class="wk-mock">${e.heroHtml || e.preview.html}</div>`;
    return `<div class="wk-empty">Screenshot coming soon</div>`;
}

function links(key, e) {
    const out = [`<button type="button" data-open="${esc(key)}">Open project</button>`];
    if (e.liveUrl) out.push(`<a href="${esc(e.liveUrl)}" target="_blank" rel="noreferrer">Live site &#8599;</a>`);
    if (e.repoUrl) out.push(`<a href="${esc(e.repoUrl)}" target="_blank" rel="noreferrer">Source &#8599;</a>`);
    return `<div class="wk-links">${out.join("")}</div>`;
}

function card(key, e) {
    const bar = e.liveUrl
        ? `<div class="wk-bar"><i></i><i></i><i></i><em>${esc(domainOf(e.liveUrl))}</em></div>`
        : `<div class="wk-bar"><em>${esc(e.type)}</em></div>`;
    const meta = [e.type, e.year, e.context].filter(Boolean).map(esc).join(" &middot; ");
    return `
        <article class="wk">
            <button class="wk-shot" type="button" data-open="${esc(key)}" aria-label="Open ${esc(e.name)}">
                ${bar}
                <span class="wk-view">${media(key, e)}</span>
            </button>
            <div class="wk-body">
                <h4 class="wk-name">${esc(e.name)}</h4>
                <p class="wk-line">${esc(e.oneLiner)}</p>
                <p class="wk-meta">${meta}</p>
                ${links(key, e)}
            </div>
        </article>`;
}

function pitchCard() {
    return `
        <article class="wk">
            <a class="wk-shot" href="https://pitch.davakoeswoyo.com" target="_blank" rel="noreferrer" aria-label="Open live client pitches">
                <div class="wk-bar"><i></i><i></i><i></i><em>pitch.davakoeswoyo.com</em></div>
                <span class="wk-view"><span class="wk-empty">Concept sites for prospective clients, live while they decide</span></span>
            </a>
            <div class="wk-body">
                <h4 class="wk-name">Client pitches</h4>
                <p class="wk-line">What I'm pitching right now: homepage concepts built as real, clickable sites.</p>
                <p class="wk-meta">In progress</p>
                <div class="wk-links"><a href="https://pitch.davakoeswoyo.com" target="_blank" rel="noreferrer">See the pitches &#8599;</a></div>
            </div>
        </article>`;
}

function row(key, e) {
    const repo = e.repoUrl ? `<a href="${esc(e.repoUrl)}" target="_blank" rel="noreferrer">Source &#8599;</a>` : "";
    return `
        <div class="row">
            <h4>${esc(e.name)}</h4>
            <p>${esc(e.oneLiner)} <span class="wk-meta">${esc([e.context, e.year].filter(Boolean).join(" · "))}</span></p>
            <span class="row-links"><button type="button" data-open="${esc(key)}">Open project</button>${repo}</span>
        </div>`;
}

function renderGroups() {
    document.querySelectorAll("[data-group]").forEach((el) => {
        const group = el.dataset.group;
        const items = entries.filter(([, e]) => e.medium === group);
        let html = items.map(([k, e]) => (group === "experiment" ? row(k, e) : card(k, e))).join("");
        if (group === "web") html += pitchCard();
        el.innerHTML = html;
    });
}

// Hovering a card slides its screenshot down to the bottom of the capture.
function measurePans() {
    document.querySelectorAll(".wk-view img").forEach((img) => {
        const set = () => {
            const view = img.parentElement;
            const pan = Math.min(0, view.clientHeight - img.clientHeight);
            img.style.setProperty("--pan", `${pan}px`);
            // Same scrolling speed whatever the page length: about 500px a second, 2 to 12 seconds.
            img.style.setProperty("--pan-time", `${Math.min(12, Math.max(2, -pan / 500)).toFixed(1)}s`);
        };
        if (img.complete) set(); else img.addEventListener("load", set, { once: true });
    });
}

/* ---------- project view ---------- */
const po = document.getElementById("po");
const poIn = document.getElementById("po-in");
const poCtx = document.getElementById("po-ctx");
const poScroll = document.getElementById("po-scroll");
const zoom = document.getElementById("zoom");
const zoomImg = document.getElementById("zoom-img");
const zoomCap = document.getElementById("zoom-cap");
let returnFocus = null;

function sections(list = []) {
    return list.map((s) => {
        const body = [].concat(s.body || []).map((p) => `<p>${p}</p>`).join("");
        const items = s.list?.length ? `<ul>${s.list.map((i) => `<li>${i}</li>`).join("")}</ul>` : "";
        return `${s.title ? `<h4>${esc(s.title)}</h4>` : ""}${body}${items}`;
    }).join("");
}

function heroOf(key, e) {
    const img = e.heroImage || firstImage(e);
    const pos = e.heroImagePosition ? ` style="object-position:${esc(e.heroImagePosition)}"` : "";
    if (img) return `<button class="po-hero" type="button" data-zoom="${esc(img)}" data-cap="${esc(e.name)}"><img src="${esc(img)}" alt="${esc(e.name)}"${pos}></button>`;
    if (VISUALS[key]) return `<div class="po-hero">${VISUALS[key]}</div>`;
    if (e.heroHtml || e.preview?.html) return `<div class="po-hero"><div>${e.heroHtml || e.preview.html}</div></div>`;
    return "";
}

function screensOf(e) {
    const shots = (e.screens || []).filter((s) => s.image);
    if (!shots.length) return "";
    return `<section><h3 class="po-screens-title">Screens</h3><div class="po-screens">${shots.map((s) => `
        <button class="po-shot" type="button" data-zoom="${esc(s.image)}" data-cap="${esc(s.label)}">
            <span><img src="${esc(s.thumb || s.image)}" alt="${esc(s.label)}" loading="lazy"></span>
            <small>${esc(s.label)}</small>
        </button>`).join("")}</div></section>`;
}

/* The full case study: an at-a-glance strip for skimmers, then five numbered sections. */
const CASE_PARTS = [["background", "Background"], ["brief", "The brief"], ["approach", "What I did"], ["highlights", "Highlights"], ["result", "Result"]];

function caseStudyOf(key, e, linksHtml) {
    const cs = e.caseStudy;
    const glance = [
        ["Role", esc(e.role)],
        ["Client", esc(e.client)],
        ["Timeline", esc(e.timeline || e.year)],
        ["Context", esc(e.context)],
        ["Tools", `<span class="chips">${(e.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</span>`],
        ["Links", linksHtml]
    ].filter(([, v]) => v);
    const parts = CASE_PARTS.filter(([k]) => cs[k]?.length).map(([k, title], i) => {
        const body = Array.isArray(cs[k]) && k === "highlights"
            ? `<ul>${cs[k].map((h) => `<li>${h}</li>`).join("")}</ul>`
            : [].concat(cs[k]).map((p) => `<p>${p}</p>`).join("");
        return `<section><h3><span>${String(i + 1).padStart(2, "0")}</span>${title}</h3><div>${body}</div></section>`;
    }).join("");
    return `
        <header class="po-head"><h2 id="po-name">${esc(e.name)}</h2><p>${esc(e.oneLiner)}</p></header>
        <dl class="po-glance">${glance.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("")}</dl>
        ${heroOf(key, e)}
        <div class="po-case">${parts}</div>
        ${screensOf(e)}`;
}

function openProject(key, trigger) {
    const e = work[key];
    if (!e) return;
    returnFocus = trigger || document.activeElement;
    const linksHtml = [
        e.liveUrl ? `<a href="${esc(e.liveUrl)}" target="_blank" rel="noreferrer">${esc(domainOf(e.liveUrl))} &#8599;</a>` : "",
        e.repoUrl ? `<a href="${esc(e.repoUrl)}" target="_blank" rel="noreferrer">Source on GitHub &#8599;</a>` : ""
    ].filter(Boolean).join("<br>");

    poCtx.textContent = e.context || "";
    if (e.caseStudy) {
        poIn.innerHTML = caseStudyOf(key, e, linksHtml);
    } else {
        poIn.innerHTML = `
        <header class="po-head"><h2 id="po-name">${esc(e.name)}</h2><p>${esc(e.oneLiner)}</p></header>
        ${heroOf(key, e)}
        <div class="po-cols">
            <div class="po-main">
                <section><h3>About ${esc(e.name)}</h3>${sections(e.descSections)}</section>
                <section><h3>What I did</h3>${sections(e.roleSections)}</section>
            </div>
            <dl class="po-side">
                <div><dt>Type</dt><dd>${esc(e.type)}</dd></div>
                ${e.year ? `<div><dt>Year</dt><dd>${esc(e.year)}</dd></div>` : ""}
                <div><dt>Context</dt><dd>${esc(e.context)}</dd></div>
                <div><dt>Tools</dt><dd class="chips">${(e.stack || []).map((t) => `<span>${esc(t)}</span>`).join("")}</dd></div>
                ${linksHtml ? `<div><dt>Links</dt><dd>${linksHtml}</dd></div>` : ""}
            </dl>
        </div>
        ${screensOf(e)}`;
    }
    po.hidden = false;
    poScroll.scrollTop = 0;
    document.body.classList.add("locked");
    document.getElementById("po-close").focus();
}

function closeProject() {
    if (po.hidden) return;
    closeZoom();
    po.hidden = true;
    document.body.classList.remove("locked");
    returnFocus?.focus?.();
}

function openZoom(src, cap) {
    zoomImg.src = src;
    zoomImg.alt = cap || "";
    zoomCap.textContent = cap || "";
    zoom.hidden = false;
    document.getElementById("zoom-close").focus();
}

function closeZoom() {
    if (zoom.hidden) return;
    zoom.hidden = true;
    zoomImg.removeAttribute("src");
}

document.addEventListener("click", (ev) => {
    const opener = ev.target.closest("[data-open]");
    if (opener) { openProject(opener.dataset.open, opener); return; }
    const z = ev.target.closest("[data-zoom]");
    if (z) { openZoom(z.dataset.zoom, z.dataset.cap); return; }
    if (ev.target === zoom) closeZoom();
});
document.getElementById("po-close").addEventListener("click", closeProject);
document.getElementById("zoom-close").addEventListener("click", closeZoom);
document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (!zoom.hidden) closeZoom(); else closeProject();
});

/* ---------- page furniture ---------- */
function splitName() {
    const el = document.getElementById("hero-name");
    if (!el || reduceMotion) return;
    const text = el.textContent.trim();
    let i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((word) =>
        `<span aria-hidden="true">${[...word].map((ch) => `<span class="ch" style="--i:${i++}">${esc(ch)}</span>`).join("")}</span>`
    ).join(" ");
}

function marquees() {
    document.querySelectorAll(".marquee-track").forEach((track) => {
        const item = track.firstElementChild;
        if (item && track.children.length === 1) track.appendChild(item.cloneNode(true));
    });
}

const header = document.getElementById("hd");
const hero = document.getElementById("top");
const steps = [...document.querySelectorAll(".step")];
const meter = document.getElementById("meter");
let lastY = window.scrollY;
let ticking = false;

function onScroll() {
    ticking = false;
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    const pastHero = y > (hero?.offsetHeight || 600) * 0.6;
    header.classList.toggle("is-hidden", pastHero && y > lastY + 2);
    if (y < lastY - 2) header.classList.remove("is-hidden");
    lastY = y;

    // Experience: each role lights up once it reaches the reading line.
    const line = window.innerHeight * 0.65;
    let on = 0;
    for (const s of steps) {
        const lit = s.getBoundingClientRect().top < line;
        s.classList.toggle("is-on", lit);
        if (lit) on += 1;
    }
    if (meter) meter.style.setProperty("--p", steps.length ? on / steps.length : 0);
}

window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
window.addEventListener("resize", () => { measurePans(); onScroll(); }, { passive: true });

document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
splitName();
marquees();
renderGroups();
measurePans();
onScroll();
}
