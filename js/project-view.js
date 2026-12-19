/* Writes the HTML for the work cards and for each project's page, from portfolio-data.js.
   The homepage (main.js) uses it in the browser, and tools/build-pages.mjs uses it to write each
   project's own page under /work/, so search engines can read every case study. */
(function (root) {
    const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const domainOf = (url = "") => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const firstImage = (e) => e.screens?.find((s) => s.image)?.image || e.preview?.screenshotUrl || "";
    // Cards show a light 720px crop of the top of the page. Website cards also have a full-length capture
    // for the hover scroll; it loads only on devices that can hover, once the pointer reaches the grid.
    const cardImage = (e) => e.cardImage || e.screens?.find((s) => s.image)?.thumb || e.preview?.screenshotUrl || firstImage(e);
    const tallImage = (e) => (e.medium === "web" ? e.preview?.screenshotUrl || "" : "");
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

    // `page` is a project's own page: its name is the page heading and "More projects" are links.
    function projectView(work, { reduceMotion = false, page = false } = {}) {
        const entries = Object.entries(work);
        const nameTag = page ? "h1" : "h2";
        const moreTag = page ? "a" : "button";
        // Section headings sit one level under the name.
        const subTag = page ? "h2" : "h3";

        function media(key, e) {
            if (VISUALS[key] && !e.preview?.screenshotUrl) return VISUALS[key];
            const img = cardImage(e);
            const tall = tallImage(e);
            if (img) return `<img src="${esc(img)}"${tall ? ` data-tall="${esc(tall)}"` : ""} alt="" loading="lazy" decoding="async">`;
            if (e.heroHtml || e.preview?.html) return `<div class="wk-mock">${e.heroHtml || e.preview.html}</div>`;
            return `<div class="wk-empty">Screenshot coming soon</div>`;
        }

        function links(key, e) {
            const out = [`<a href="work/${esc(key)}/" data-open="${esc(key)}">Open project</a>`];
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
                    <span class="row-links"><a href="work/${esc(key)}/" data-open="${esc(key)}">Open project</a>${repo}</span>
                </div>`;
        }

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
                    <${nameTag} id="po-name">${esc(e.name)}</${nameTag}>
                    <p class="po-lede">${esc(e.oneLiner)}</p>
                    ${acts.length ? `<div class="po-acts">${acts.join("")}</div>` : ""}
                </div>`;
        }

        function screensOf(e) {
            const shots = (e.screens || []).filter((s) => s.image);
            if (!shots.length) return "";
            return `<section id="po-screens" data-toc="Screens"><${subTag} class="po-screens-title">Screens</${subTag}><div class="po-screens">${shots.map((s) => `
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
                    <${subTag} class="po-more-title">More projects</${subTag}>
                    <div class="po-more-grid">${next.map((k) => {
                        const e = work[k];
                        const hasMedia = cardImage(e) || VISUALS[k] || e.heroHtml || e.preview?.html;
                        const shot = hasMedia ? media(k, e) : `<span class="po-more-ph">${esc(e.type)}</span>`;
                        return `
                        <${moreTag} class="po-more-card" ${page ? `href="../${esc(k)}/"` : `type="button" data-open="${esc(k)}"`}>
                            <span class="po-more-shot">${shot}</span>
                            <span class="po-more-meta">${[e.type, e.year].filter(Boolean).map(esc).join(" &middot; ")}</span>
                            <span class="po-more-name">${esc(e.name)}</span>
                            <span class="po-more-line">${esc(e.oneLiner)}</span>
                            <span class="po-more-go">View project &#8594;</span>
                        </${moreTag}>`;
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
                return `<section data-toc="${title}"><${subTag}><span>${String(i + 1).padStart(2, "0")}</span>${title}</${subTag}><div>${body}</div></section>`;
            }).join("");
            return `${headOf(e)}${stageOf(key, e, specOf(e))}<div class="po-case">${parts}</div>${screensOf(e)}${moreOf(key)}`;
        }

        return { esc, domainOf, cardImage, stageSrc, stageVisual: (key) => STAGE_VISUALS[key] || "", card, pitchCard, row, caseStudyOf };
    }

    root.projectView = projectView;
})(typeof window !== "undefined" ? window : globalThis);
