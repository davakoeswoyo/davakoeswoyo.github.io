{
const { work = {} } = window.portfolioData || {};
const entries = Object.entries(work);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
const domainOf = (url = "") => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const firstImage = (e) => e.screens?.find((s) => s.image)?.image || e.preview?.screenshotUrl || "";
// Cards show a light 720px crop of the top of the page. Website cards also have a full-length capture
// for the hover scroll; it loads only on devices that can hover, once the pointer reaches the grid.
const cardImage = (e) => e.cardImage || e.screens?.find((s) => s.image)?.thumb || e.preview?.screenshotUrl || firstImage(e);
const tallImage = (e) => (e.medium === "web" ? e.preview?.screenshotUrl || "" : "");
const canPan = !reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
// The picture at the top of a project page, fetched early so it's there when the project opens.
const stageSrc = (e) => (e.heroVideo ? e.heroVideo.poster : e.stageImage || e.heroImage || firstImage(e)) || "";

// Projects without screenshots show how they work instead.
const VISUALS = {
    homeserver: `
        <div class="sys">
            <div class="term" role="list">
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>photo library</span><em>11,773 photos</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>local AI &amp; search</span><em>ok</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>storage</span><em>1.1 of 4 TB</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>health &amp; alerting</span><em>16 checks</em></div>
            </div>
            <p class="sys-note">No open ports, reached privately over Tailscale.</p>
        </div>`
};

// Bigger visuals for the project page, where the card-sized one would float in empty space.
const STAGE_VISUALS = {
    homeserver: `
        <div class="sys sys-lg">
            <div class="sys-bar"><span>home server</span><span>Ubuntu &middot; i5-7600K &middot; RTX 3060 12 GB &middot; 16 GB RAM</span></div>
            <div class="term" role="list">
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>photo library</span><i>Immich</i><em>11,773 photos &middot; 117 GB</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>local AI</span><i>Ollama + Open WebUI</i><em>also runs Loom's summaries</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>private search</span><i>SearXNG</i><em>wired into the AI</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>image generation</span><i>Automatic1111</i><em>shares the 12 GB GPU</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>file archive</span><i>copyparty</i><em>Google Takeout files</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>game server</span><i>Minecraft</i><em>Java + console players</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>storage</span><i>4 TB drive</i><em>1.1 TB used</em></div>
                <div role="listitem"><b aria-hidden="true">&#9679;</b><span>health checks</span><i>16 checks</i><em>alerts on Discord</em></div>
            </div>
            <p class="sys-note">No open ports, reached privately over Tailscale. Built and run with Claude Code.</p>
        </div>`
};

/* ---------- cards ---------- */
function media(key, e) {
    if (VISUALS[key] && !e.preview?.screenshotUrl) return VISUALS[key];
    const img = cardImage(e);
    const tall = tallImage(e);
    if (img) return `<img src="${esc(img)}"${tall ? ` data-tall="${esc(tall)}"` : ""} alt="" loading="lazy" decoding="async">`;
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

function stageOf(key, e, after = "") {
    if (STAGE_VISUALS[key]) return `<div class="po-hero po-hero-fit">${STAGE_VISUALS[key]}</div>${after}`;
    if (e.heroVideo) return videoStage(e, after);
    const img = e.heroImage || firstImage(e);
    if (!img) {
        if (VISUALS[key]) return `<div class="po-hero">${VISUALS[key]}</div>${after}`;
        if (e.heroHtml || e.preview?.html) return `<div class="po-hero"><div>${e.heroHtml || e.preview.html}</div></div>${after}`;
        return `<div class="po-nostage">${after}</div>`;
    }
    const pos = e.heroImagePosition ? ` style="object-position:${esc(e.heroImagePosition)}"` : "";
    const zoomAttrs = `data-zoom="${esc(img)}" data-cap="${esc(e.name)}"`;
    const shown = e.stageImage || img;
    // One button: "Try it live" where the site can be shown here, otherwise open it (or enlarge the picture).
    const live = e.liveEmbed && e.liveUrl
        ? `<button class="po-fbtn po-live-btn" type="button" data-live="${esc(e.liveUrl)}"><b aria-hidden="true"></b><span>Try it live</span></button>` : "";
    const other = e.liveUrl
        ? `<a class="po-fbtn${live ? " po-alt" : ""}" href="${esc(e.liveUrl)}" target="_blank" rel="noreferrer">Open site &#8599;</a>`
        : `<button class="po-fbtn" type="button" ${zoomAttrs}>Enlarge</button>`;
    return `
        <div class="po-stage">
            <div class="po-frame">
                <div class="po-fbar">
                    <span class="po-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="po-url">${esc(e.liveUrl ? domainOf(e.liveUrl) : e.name)}</span>
                    <span class="po-fbtns">${live}${other}</span>
                </div>
                <div class="po-view"><button class="po-shotbtn" type="button" ${zoomAttrs} aria-label="Enlarge the screenshot of ${esc(e.name)}"><img src="${esc(shown)}" alt=""${pos}></button></div>
            </div>
            ${after}
        </div>`;
}

// A silent looping demo in the same frame; it waits for a press when the visitor prefers reduced motion.
// With `controls`, it's a narrated video instead: sound, the browser's own controls, nothing autoplays,
// and the facts card sits below the frame so it doesn't cover the controls.
function videoStage(e, after) {
    const v = e.heroVideo;
    const sources = [v.webm && `<source src="${esc(v.webm)}" type="video/webm">`, v.mp4 && `<source src="${esc(v.mp4)}" type="video/mp4">`].filter(Boolean).join("");
    if (v.controls) return `
        <div class="po-stage po-stage-talk">
            <div class="po-frame">
                <div class="po-fbar">
                    <span class="po-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="po-url">${esc(v.title || e.name)}</span>
                    <span class="po-fbtns">${v.note ? `<span class="po-fbtn po-fnote">${esc(v.note)}</span>` : ""}</span>
                </div>
                <div class="po-view"><video class="po-video po-video-talk" controls playsinline preload="none" poster="${esc(v.poster || "")}" aria-label="${esc(v.label || e.name)}">${sources}</video></div>
            </div>
            ${after}
        </div>`;
    return `
        <div class="po-stage">
            <div class="po-frame">
                <div class="po-fbar">
                    <span class="po-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="po-url">${esc(e.name)}</span>
                    <span class="po-fbtns"><button class="po-fbtn" type="button" data-vid aria-pressed="${reduceMotion ? "false" : "true"}">${reduceMotion ? "Play" : "Pause"}</button></span>
                </div>
                <div class="po-view"><video class="po-video" muted loop playsinline preload="${reduceMotion ? "none" : "auto"}"${reduceMotion ? "" : " autoplay"} poster="${esc(v.poster || "")}" aria-label="${esc(v.label || e.name)}">${sources}</video></div>
            </div>
            ${after}
        </div>`;
}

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

const fact = (v) => {
    const [main, note] = [].concat(v || []);
    return main ? `${esc(main)}${note ? `<small>${esc(note)}</small>` : ""}` : "";
};

// The facts card that sits over the bottom of the screenshot.
function specOf(e) {
    const tools = e.stack?.length ? `<span class="chips">${e.stack.map((t) => `<span>${esc(t)}</span>`).join("")}</span>` : "";
    const items = [["Role", fact(e.role)], [esc(e.clientLabel || "Client"), fact(e.client)], ["Timeline", fact(e.timeline || e.year)], ["Tools", tools]].filter(([, v]) => v);
    return `<dl class="po-spec">${items.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}

function headOf(e) {
    const eyebrow = [e.type, e.year].filter(Boolean).map(esc).join(" &middot; ");
    const acts = [];
    if (e.liveUrl) acts.push(`<a class="btn po-cta" href="${esc(e.liveUrl)}" target="_blank" rel="noreferrer">Visit the live site &#8599;</a>`);
    else if (e.cta) {
        const away = !e.cta[1].startsWith("mailto:");
        acts.push(`<a class="btn po-cta" href="${esc(e.cta[1])}"${away ? ` target="_blank" rel="noreferrer"` : ""}>${esc(e.cta[0])}${away ? " &#8599;" : ""}</a>`);
    }
    if (e.repoUrl) acts.push(`<a class="btn${e.liveUrl || e.cta ? "" : " po-cta"}" href="${esc(e.repoUrl)}" target="_blank" rel="noreferrer">View the code on GitHub &#8599;</a>`);
    if ((e.screens || []).some((s) => s.image)) acts.push(`<button class="btn" type="button" data-jump="po-screens">See the screens &#8595;</button>`);
    return `
        <div class="po-head" data-toc="Overview">
            ${eyebrow ? `<p class="po-eyebrow">${eyebrow}</p>` : ""}
            <h2 id="po-name">${esc(e.name)}</h2>
            <p class="po-lede">${esc(e.oneLiner)}</p>
            ${acts.length ? `<div class="po-acts">${acts.join("")}</div>` : ""}
        </div>`;
}

function screensOf(e) {
    const shots = (e.screens || []).filter((s) => s.image);
    if (!shots.length) return "";
    return `<section id="po-screens" data-toc="Screens"><h3 class="po-screens-title">Screens</h3><div class="po-screens">${shots.map((s) => `
        <button class="po-shot" type="button" data-zoom="${esc(s.image)}" data-cap="${esc(s.label)}" aria-label="Enlarge: ${esc(s.label)}">
            <span><img src="${esc(s.thumb || s.image)}" alt="" loading="lazy"></span>
            <small>${esc(s.label)}</small>
        </button>`).join("")}</div></section>`;
}

// "Read next": the three projects after this one in homepage order, wrapping round at the end.
function moreOf(key) {
    const keys = entries.map(([k]) => k);
    const at = keys.indexOf(key);
    const next = [1, 2, 3].map((n) => keys[(at + n) % keys.length]).filter((k) => k !== key);
    return `
        <section class="po-more" data-toc="More projects">
            <h3 class="po-more-title">More projects</h3>
            <div class="po-more-grid">${next.map((k) => {
                const e = work[k];
                const hasMedia = cardImage(e) || VISUALS[k] || e.heroHtml || e.preview?.html;
                const shot = hasMedia ? media(k, e) : `<span class="po-more-ph">${esc(e.type)}</span>`;
                return `
                <button class="po-more-card" type="button" data-open="${esc(k)}">
                    <span class="po-more-shot">${shot}</span>
                    <span class="po-more-meta">${[e.type, e.year].filter(Boolean).map(esc).join(" &middot; ")}</span>
                    <span class="po-more-name">${esc(e.name)}</span>
                    <span class="po-more-line">${esc(e.oneLiner)}</span>
                    <span class="po-more-go">View project &#8594;</span>
                </button>`;
            }).join("")}</div>
        </section>`;
}

/* The full case study: the facts card for skimmers, then five numbered sections. */
const CASE_PARTS = [["background", "Background"], ["brief", "The brief"], ["approach", "What I did"], ["highlights", "Highlights"], ["result", "Result"]];

// Headline numbers above the result text: [number, what it counts].
const figuresOf = (figs = []) => figs.length
    ? `<dl class="po-figs">${figs.map(([n, label]) => `<div><dt>${esc(label)}</dt><dd data-count>${esc(n)}</dd></div>`).join("")}</dl>` : "";

function caseStudyOf(key, e) {
    const cs = e.caseStudy;
    const parts = CASE_PARTS.filter(([k]) => cs[k]?.length).map(([k, title], i) => {
        let body = Array.isArray(cs[k]) && k === "highlights"
            ? `<ul>${cs[k].map((h) => `<li>${h}</li>`).join("")}</ul>`
            : [].concat(cs[k]).map((p) => `<p>${p}</p>`).join("");
        if (k === "result") body = figuresOf(cs.figures) + body;
        return `<section data-toc="${title}"><h3><span>${String(i + 1).padStart(2, "0")}</span>${title}</h3><div>${body}</div></section>`;
    }).join("");
    return `${headOf(e)}${stageOf(key, e, specOf(e))}<div class="po-case">${parts}</div>${screensOf(e)}${moreOf(key)}`;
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
    if (opener) { openProject(opener.dataset.open, opener); return; }
    const z = ev.target.closest("[data-zoom]");
    if (z) { openZoom(z.dataset.zoom, z.dataset.cap, z); return; }
    if (ev.target === zoom) closeZoom();
});
document.getElementById("po-close").addEventListener("click", closeProject);
document.getElementById("zoom-close").addEventListener("click", () => closeZoom());
document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (poToc.classList.contains("is-open")) { setTocOpen(false); poToc.querySelector(".po-toc-cur").focus(); return; }
    if (!zoom.hidden) closeZoom(); else closeProject();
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
