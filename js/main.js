{
const { work = {} } = window.portfolioData || {};
const entries = Object.entries(work);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// On a project's own page (/work/laia/) the project is already written into the page.
const PAGE = document.documentElement.dataset.project || "";
const { esc, domainOf, stageSrc, card, pitchCard, row, caseStudyOf } = window.projectView(work, { reduceMotion });
const canPan = !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- cards ---------- */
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
function panOf(img) {
    const view = img.parentElement;
    const pan = Math.min(0, view.clientHeight - img.clientHeight);
    img.style.setProperty("--pan", `${pan}px`);
    // Same scrolling speed whatever the page length: about 500px a second, 2 to 12 seconds.
    img.style.setProperty("--pan-time", `${Math.min(12, Math.max(2, -pan / 500)).toFixed(1)}s`);
}

function measurePans() {
    document.querySelectorAll(".wk-view img").forEach((img) => {
        if (img.complete) panOf(img); else img.addEventListener("load", () => panOf(img), { once: true });
    });
}

// Swap a grid's cards to their full-length captures; the top of each looks the same, so it's seamless.
function upgradeCards(grid) {
    grid.querySelectorAll(".wk-view img[data-tall]").forEach((img) => {
        const tall = img.dataset.tall;
        img.removeAttribute("data-tall");
        const pre = new Image();
        pre.src = tall;
        pre.decode().catch(() => {}).then(() => {
            img.addEventListener("load", () => panOf(img), { once: true });
            img.src = tall;
        });
    });
}

function readyPans() {
    if (!canPan) return;
    document.querySelectorAll(".grid").forEach((grid) => {
        if (!grid.querySelector("img[data-tall]")) return;
        const go = () => upgradeCards(grid);
        grid.addEventListener("pointerenter", go, { once: true });
        grid.addEventListener("focusin", go, { once: true });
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

/* The project's screenshot in a browser window. Sites that allow it switch to the real site, on desktop only. */
const LIVE_W = 1280;
const fitObs = new ResizeObserver((list) => list.forEach(({ target }) => target.style.setProperty("--s", target.clientWidth / LIVE_W)));

function toggleVideo(btn) {
    const vid = btn.closest(".po-frame").querySelector("video");
    const show = (playing) => { btn.textContent = playing ? "Pause" : "Play"; btn.setAttribute("aria-pressed", String(playing)); };
    if (vid.paused) { show(true); vid.play()?.catch(() => show(false)); }
    else { vid.pause(); show(false); }
}

function toggleLive(btn) {
    const frame = btn.closest(".po-frame");
    const view = frame.querySelector(".po-view");
    const on = !frame.classList.contains("is-live");
    if (on && !view.querySelector(".po-live")) {
        const box = document.createElement("div");
        box.className = "po-live";
        box.innerHTML = `<p class="po-live-wait">Loading the live site&hellip;</p>`;
        const frameEl = document.createElement("iframe");
        frameEl.title = `Live view of ${domainOf(btn.dataset.live)}`;
        // Scripts and forms work, but the site can't take over this page.
        frameEl.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox");
        frameEl.addEventListener("load", () => box.classList.add("is-ready"), { once: true });
        frameEl.src = btn.dataset.live;
        box.prepend(frameEl);
        view.appendChild(box);
        fitObs.observe(view);
    }
    if (!on) { view.querySelector(".po-live")?.remove(); fitObs.unobserve(view); }
    frame.classList.toggle("is-live", on);
    frame.parentElement.classList.toggle("is-live", on);
    btn.querySelector("span").textContent = on ? "Back to screenshot" : "Try it live";
}

/* Section list: lines on the left edge on desktop, a menu in the top bar on smaller screens. */
const poToc = document.getElementById("po-toc");
let tocItems = [];

function buildToc() {
    tocItems = [...poIn.querySelectorAll("[data-toc]")];
    tocItems.forEach((s) => s.setAttribute("tabindex", "-1"));
    poToc.innerHTML = `
        <button class="po-toc-cur" type="button" aria-expanded="false" aria-controls="po-toc-list">
            <span></span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
        </button>
        <ol id="po-toc-list">${tocItems.map((s, i) => `<li><button type="button" data-jump-i="${i}"><i aria-hidden="true"></i><span>${esc(s.dataset.toc)}</span></button></li>`).join("")}</ol>`;
    setTocOpen(false);
    updateToc();
}

function setTocOpen(open) {
    poToc.classList.toggle("is-open", open);
    poToc.querySelector(".po-toc-cur")?.setAttribute("aria-expanded", String(open));
}

function updateToc() {
    if (!tocItems.length) return;
    const line = poScroll.getBoundingClientRect().top + poScroll.clientHeight * 0.3;
    let on = 0;
    tocItems.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) on = i; });
    if (poScroll.scrollTop + poScroll.clientHeight >= poScroll.scrollHeight - 4) on = tocItems.length - 1;
    poToc.querySelectorAll("ol button").forEach((b, i) => {
        b.classList.toggle("is-on", i === on);
        if (i === on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    poToc.querySelector(".po-toc-cur span").textContent = tocItems[on].dataset.toc;
}

function jumpTo(el) {
    const y = poScroll.scrollTop + el.getBoundingClientRect().top - poScroll.getBoundingClientRect().top - 24;
    poScroll.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
    el.focus({ preventScroll: true });
}

let tocTick = false;
poScroll.addEventListener("scroll", () => {
    if (tocTick) return;
    tocTick = true;
    requestAnimationFrame(() => { tocTick = false; updateToc(); });
}, { passive: true });

/* Each project has its own address (#project-laia), so the browser's Back button and a phone's
   back swipe close it, and a link can open one directly. */
const PROJECT_HASH = "#project-";
const keyFromHash = () => {
    const hash = decodeURIComponent(location.hash);
    const key = hash.startsWith(PROJECT_HASH) ? hash.slice(PROJECT_HASH.length) : "";
    return work[key] ? key : "";
};
// Everything but the open layers: made inert so Tab and screen readers stay inside the project.
const pageParts = () => [...document.body.children].filter((el) => el !== po && el !== zoom && el.tagName !== "SCRIPT");

/* Opening a project: the card's screenshot grows into the project's browser window while the page
   blurs away behind it, and closing shrinks it back into the card. Browsers without view
   transitions, and visitors who prefer less motion, get the project straight away. */
const canMorph = !reduceMotion && typeof document.startViewTransition === "function";
document.documentElement.classList.toggle("can-morph", canMorph);
const inView = (el) => {
    const r = el?.getBoundingClientRect();
    return !!r && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
};
const cardShot = (key) => document.querySelector(`.wk-shot[data-open="${key}"]`);
const stageEl = () => poIn.querySelector(".po-frame, .po-hero");

function morph(dir, update, from, toOf) {
    if (!canMorph) { update(); return; }
    const root = document.documentElement;
    const shared = inView(from);
    let to = null;
    root.classList.add(`vt-${dir}`);
    if (shared) from.style.viewTransitionName = "shot";
    const t = document.startViewTransition(() => {
        if (shared) from.style.viewTransitionName = "";
        update();
        to = shared ? toOf() : null;
        if (!inView(to)) { to = null; return; }
        to.style.viewTransitionName = "shot";
        // The window flies in on its own, so it skips its rise; the facts card waits for it to land.
        if (dir === "open") po.classList.add("is-shared");
    });
    t.finished.finally(() => {
        root.classList.remove(`vt-${dir}`);
        if (to) to.style.viewTransitionName = "";
    });
}

// The project's picture, if it isn't in yet, gets a moment (never long) so the window doesn't land empty.
const loaded = (src) => (!src || !canMorph ? Promise.resolve() : Promise.race([
    new Promise((done) => { const img = new Image(); img.onload = img.onerror = done; img.src = src; }),
    new Promise((done) => setTimeout(done, 220))
]));

let currentKey = "";
let opening = false;
let caseWatch = null;

function openProject(key, trigger, fromHistory = false, instant = false) {
    const e = work[key];
    if (!e?.caseStudy || opening) return;
    const wasHidden = po.hidden;
    // Moving between projects from "More projects" keeps focus returning to the homepage card.
    if (wasHidden) returnFocus = trigger || document.activeElement;
    if (!fromHistory) {
        const url = PROJECT_HASH + encodeURIComponent(key);
        if (wasHidden) history.pushState({ po: key }, "", url);
        else history.replaceState({ ...history.state, po: key }, "", url);
    }
    currentKey = key;
    const show = () => {
        fitObs.disconnect();
        po.classList.remove("is-shared");
        poCtx.textContent = e.context || "";
        poIn.innerHTML = caseStudyOf(key, e);
        po.hidden = false;
        poScroll.scrollTop = 0;
        buildToc();
        watchCase();
        document.body.classList.add("locked");
        pageParts().forEach((el) => { el.inert = true; });
        window.heroLight?.pause();
        document.getElementById("po-close").focus();
    };
    if (!wasHidden || instant || !canMorph) { show(); return; }
    const from = trigger?.closest(".wk")?.querySelector(".wk-shot") || cardShot(key);
    opening = true;
    loaded(stageSrc(e)).then(() => {
        opening = false;
        morph("open", show, from, stageEl);
    });
}

// Back, Escape and the browser's Back button all end here. A project opened from a link
// (nothing of ours to go back to) just clears its address instead of leaving the site.
function closeProject() {
    if (po.hidden) return;
    if (history.state?.po && !history.state.landed) { history.back(); return; }
    if (keyFromHash()) history.replaceState(null, "", location.pathname + location.search);
    hideProject();
}

function hideProject(animate = true) {
    if (po.hidden) return;
    const from = stageEl();
    const key = currentKey;
    if (animate) { morph("close", () => hideProject(false), from, () => cardShot(key)); return; }
    closeZoom(false);
    fitObs.disconnect();
    caseWatch?.disconnect();
    po.hidden = true;
    poIn.innerHTML = "";
    document.body.classList.remove("locked");
    pageParts().forEach((el) => { el.inert = false; });
    window.heroLight?.resume();
    const back = returnFocus;
    returnFocus = null;
    if (!back?.focus) return;
    // A card that gets focus back stays still; its scroll-on-focus is for keyboard browsing.
    if (back.matches(".wk-shot")) {
        back.classList.add("is-calm");
        back.addEventListener("blur", () => back.classList.remove("is-calm"), { once: true });
    }
    back.focus({ preventScroll: true });
}

// A phone's back swipe already animates the page, so it gets no second animation.
window.addEventListener("popstate", (ev) => {
    if (PAGE) return;
    const key = keyFromHash();
    if (key) openProject(key, null, true, ev.hasUAVisualTransition);
    else hideProject(!ev.hasUAVisualTransition);
});

let zoomReturn = null;

function openZoom(src, cap, trigger) {
    zoomReturn = trigger || document.activeElement;
    zoomImg.src = src;
    zoomImg.alt = cap || "";
    zoomCap.textContent = cap || "";
    zoom.hidden = false;
    po.inert = true;
    document.getElementById("zoom-close").focus();
}

function closeZoom(restoreFocus = true) {
    if (zoom.hidden) return;
    zoom.hidden = true;
    zoomImg.removeAttribute("src");
    po.inert = false;
    if (restoreFocus) zoomReturn?.focus?.({ preventScroll: true });
    zoomReturn = null;
}

document.addEventListener("click", (ev) => {
    if (ev.target.closest(".po-toc-cur")) { setTocOpen(!poToc.classList.contains("is-open")); return; }
    if (!ev.target.closest(".po-toc")) setTocOpen(false);
    const jump = ev.target.closest("[data-jump], [data-jump-i]");
    if (jump) {
        const el = jump.dataset.jump ? document.getElementById(jump.dataset.jump) : tocItems[+jump.dataset.jumpI];
        setTocOpen(false);
        if (el) jumpTo(el);
        return;
    }
    const live = ev.target.closest("[data-live]");
    if (live) { toggleLive(live); return; }
    const vid = ev.target.closest("[data-vid]");
    if (vid) { toggleVideo(vid); return; }
    const opener = ev.target.closest("[data-open]");
    if (opener) {
        // "Open project" is a link to the project's own page: a new tab or window still gets that page.
        if (opener.tagName === "A" && (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey)) return;
        ev.preventDefault();
        openProject(opener.dataset.open, opener);
        return;
    }
    const z = ev.target.closest("[data-zoom]");
    if (z) { openZoom(z.dataset.zoom, z.dataset.cap, z); return; }
    if (ev.target === zoom) closeZoom();
});
// On a project's own page, Back is a link to the homepage.
if (!PAGE) document.getElementById("po-close").addEventListener("click", closeProject);
document.getElementById("zoom-close").addEventListener("click", () => closeZoom());
document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (poToc.classList.contains("is-open")) { setTocOpen(false); poToc.querySelector(".po-toc-cur").focus(); return; }
    if (!zoom.hidden) closeZoom(); else if (!PAGE) closeProject();
});

/* ---------- motion ---------- */
// Things rise into place the first time they scroll into view. Whatever arrives together comes in
// one after another, top to bottom and left to right; `wait` holds back the first batch.
function revealer(root, wait = () => 0) {
    return new IntersectionObserver((list, io) => {
        const due = list.filter((en) => en.isIntersecting).sort((a, b) =>
            (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left));
        const start = wait();
        due.forEach((en, n) => {
            const el = en.target;
            const delay = start + Math.min(n, 6) * 130;
            el.style.setProperty("--rv-d", `${delay}ms`);
            el.classList.add("is-in");
            io.unobserve(el);
            el.querySelectorAll("[data-count]").forEach((num) => countUp(num, delay + 250));
        });
    }, { root, rootMargin: "0px 0px -8% 0px" });
}

const REVEAL = ".proof-in > div, .sec-head > *, .grp-title, .grid > .wk, .rows > .row, .steps-aside, .step, .about-photo, .about-text > *, .contact-title, .ci";

function reveals() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    // Anything already on screen waits for the hero's own entrance to finish first.
    const t0 = performance.now();
    const io = revealer(null, () => Math.max(0, 1900 - (performance.now() - t0)));
    const els = [...document.querySelectorAll(REVEAL)];
    // Hidden at once (no fade out first), then each one waits for its turn.
    els.forEach((el) => el.classList.add("rv", "rv-now"));
    void document.body.offsetHeight;
    els.forEach((el) => { el.classList.remove("rv-now"); io.observe(el); });
}

// Inside a project: sections, screens and the "More projects" cards, after the page's entrance.
function watchCase() {
    caseWatch?.disconnect();
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const t0 = performance.now();
    caseWatch = revealer(poScroll, () => (performance.now() - t0 < 1000 ? 700 : 0));
    poIn.querySelectorAll(".po-case > section, .po-screens-title, .po-shot, .po-more-title, .po-more-card").forEach((el) => {
        el.classList.add("rv");
        caseWatch.observe(el);
    });
}

// Numbers count up from zero (1,800 and 8.9 keep their comma and decimal); the "/10" stays put.
function countUp(el, delay = 0) {
    if (reduceMotion) return;
    const nodes = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
        const node = walk.currentNode;
        if (/\d/.test(node.nodeValue) && !node.parentElement.closest("small")) nodes.push(node);
    }
    if (!nodes.length) return;
    const finals = nodes.map((n) => n.nodeValue);
    const at = (p) => nodes.forEach((n, i) => {
        n.nodeValue = finals[i].replace(/\d[\d,]*(?:\.\d+)?/g, (m) => {
            const places = (m.split(".")[1] || "").length;
            return (parseFloat(m.replace(/,/g, "")) * p).toLocaleString("en-US", {
                minimumFractionDigits: places, maximumFractionDigits: places, useGrouping: m.includes(",")
            });
        });
    });
    at(0);
    const t0 = performance.now() + delay;
    const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / 2000));
        if (p < 1) { at(1 - Math.pow(1 - p, 4)); requestAnimationFrame(tick); }
        else nodes.forEach((n, i) => { n.nodeValue = finals[i]; });
    };
    requestAnimationFrame(tick);
}

// Projects' pictures load as soon as the pointer reaches their card.
const warmed = new Set();
document.addEventListener("pointerover", (ev) => {
    const key = ev.target.closest?.(".wk")?.querySelector("[data-open]")?.dataset.open;
    if (!key || warmed.has(key)) return;
    warmed.add(key);
    const src = stageSrc(work[key]);
    if (src) new Image().src = src;
}, { passive: true });

/* ---------- page furniture ---------- */
function splitName() {
    const el = document.getElementById("hero-name");
    if (!el || reduceMotion || el.querySelector(".ch")) return;
    const text = el.textContent.trim();
    let i = 0;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(" ").map((word) =>
        `<span aria-hidden="true">${[...word].map((ch) => `<span class="ch" style="--i:${i++}">${esc(ch)}</span>`).join("")}</span>`
    ).join(" ");
}

// The track scrolls left by half its width and starts over, so each half must be at least as
// wide as the screen. Copies are added to fill it, and the duration grows with them to keep the speed.
function marquees() {
    document.querySelectorAll(".marquee-track").forEach((track) => {
        const item = track.firstElementChild;
        const width = item?.getBoundingClientRect().width;
        if (!width) return;
        const perHalf = Math.max(1, Math.ceil(track.parentElement.clientWidth / width));
        while (track.children.length < perHalf * 2) track.appendChild(item.cloneNode(true));
        while (track.children.length > perHalf * 2) track.lastElementChild.remove();
        track.style.animationDuration = `${36 * perHalf}s`;
    });
}

const header = document.getElementById("hd");
const hero = document.getElementById("top");
const heroBody = hero?.querySelector(".hero-body");
let heroH = hero?.offsetHeight || 600;
let heroP = -1;

// Scrolling away from the hero: the name and its lines drift up and fade, and the light dims.
function heroScroll(y) {
    if (reduceMotion || !heroBody) return;
    const p = Math.min(1, Math.max(0, y / (heroH * 0.75)));
    if (Math.abs(p - heroP) < 0.002) return;
    heroP = p;
    heroBody.style.setProperty("--hp", p.toFixed(3));
    window.heroLight?.dim(1 - p * 0.4);
}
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
    heroScroll(y);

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

// A project's own page: the section list, the reveals and the video's pause button, nothing else.
function startPage() {
    currentKey = PAGE;
    buildToc();
    watchCase();
    if (!reduceMotion) return;
    po.querySelectorAll("video[autoplay]").forEach((v) => {
        v.removeAttribute("autoplay");
        v.pause();
        const btn = v.closest(".po-frame")?.querySelector("[data-vid]");
        if (btn) { btn.textContent = "Play"; btn.setAttribute("aria-pressed", "false"); }
    });
}

function startHome() {
    window.addEventListener("scroll", () => {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener("resize", () => { heroH = hero?.offsetHeight || 600; measurePans(); marquees(); onScroll(); }, { passive: true });

    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
    splitName();
    marquees();
    document.fonts?.ready.then(marquees);
    renderGroups();
    measurePans();
    readyPans();
    reveals();
    onScroll();

    // Arriving on a project's own address opens it straight away.
    const landing = keyFromHash();
    if (landing) {
        history.replaceState({ po: landing, landed: true }, "", location.href);
        openProject(landing, document.querySelector(`.wk-shot[data-open="${landing}"], .row [data-open="${landing}"]`), true, true);
    }
}

if (PAGE) startPage(); else startHome();
}
