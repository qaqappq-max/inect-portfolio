/* INECT Portfolio — app engine
   Hash routes:  #/            home (category wheel)
                 #/c/<cat>     category
                 #/p/<project> project detail
   All injected strings come from the static data files and pass through esc(). */
(() => {
  "use strict";

  const D = window.PORTFOLIO;
  const UI = window.UI_TEXT;
  const LANGS = ["ko", "en", "ja", "zh"];
  const LANG_LABEL = { ko: "한국어", en: "English", ja: "日本語", zh: "简体中文" };
  const LANG_SHORT = { ko: "KO", en: "EN", ja: "JA", zh: "ZH" };

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- language ---------- */
  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    let saved = null;
    try { saved = localStorage.getItem("inect.lang"); } catch (e) { /* storage blocked */ }
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.languages || [navigator.language || "ko"]).map((l) => l.toLowerCase());
    for (const l of nav) {
      if (l.startsWith("ko")) return "ko";
      if (l.startsWith("ja")) return "ja";
      if (l.startsWith("zh")) return "zh";
      if (l.startsWith("en")) return "en";
    }
    return "ko";
  }
  let lang = detectLang();

  const t = (key) => (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key;
  const L = (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[lang] ?? obj.en ?? obj.ko ?? "");

  function setLang(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem("inect.lang", next); } catch (e) { /* storage blocked */ }
    document.documentElement.lang = next;
    renderChrome();
    route(true);
  }

  /* ---------- icons ---------- */
  const I = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  };

  /* ---------- chrome (topbar, modal, footer) ---------- */
  function renderChrome() {
    document.title = t("siteTitle");
    $('meta[name="description"]').setAttribute("content", t("metaDesc"));

    $("#topNav").innerHTML = D.categories
      .map((c) => `<a href="#/c/${c.id}" data-cat="${c.id}">${esc(L(c.title))}</a>`)
      .join("");
    $("#langBtn").innerHTML = `${I.globe}<span>${LANG_SHORT[lang]}</span>${I.chev}`;
    $("#langBtn").setAttribute("aria-label", t("language"));
    $("#langMenu").innerHTML = LANGS.map(
      (l) => `<li><button type="button" data-lang="${l}" aria-current="${l === lang}"><span>${LANG_LABEL[l]}</span><small>${LANG_SHORT[l]}</small></button></li>`
    ).join("");
    $("#contactBtn").textContent = t("contact");

    const c = D.company;
    $("#contactModal .modal-card").innerHTML = `
      <button class="modal-x" type="button" data-close aria-label="${esc(t("close"))}">${I.x}</button>
      <h3>${esc(t("ctaModalTitle"))}</h3>
      <p>${esc(t("ctaModalBody"))}</p>
      <div class="row"><small>Email</small><span><a href="mailto:${esc(c.email)}?subject=${encodeURIComponent(t("mailSubject"))}">${esc(c.email)}</a><button class="copy-btn" type="button" data-copy="${esc(c.email)}">${esc(t("copy"))}</button></span></div>
      <div class="row"><small>${esc(t("studio"))}</small><span>INECT, ${esc(t("location"))}</span></div>
      <div class="row"><small>${esc(t("response"))}</small><span>${esc(t("responseTime"))}</span></div>`;

    $("#footer").innerHTML = `<div class="wrap">
      <div><b>INECT</b><br>${esc(t("footerRep"))} ${esc(c.representative)}, ${esc(t("footerBiz"))} ${esc(c.biz)}<br>${esc(c.address)}<br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
      <div>© ${new Date().getFullYear()} INECT<br>${esc(t("footerNote"))}</div>
    </div>`;
  }

  /* ---------- views ---------- */
  const views = { home: $("#view-home"), cat: $("#view-cat"), project: $("#view-project") };
  function show(name) {
    for (const [k, el] of Object.entries(views)) el.classList.toggle("active", k === name);
    document.body.classList.toggle("is-home", name === "home");
  }
  function setCatColor(color) {
    document.documentElement.style.setProperty("--cat", color || "#ffffff");
  }
  function markNav(catId) {
    document.querySelectorAll("#topNav a").forEach((a) => a.classList.toggle("on", a.dataset.cat === catId));
  }
  const catById = (id) => D.categories.find((c) => c.id === id);
  const projectsOf = (id) => D.projects.filter((p) => p.cat === id);
  const privateBadge = () => `<span class="badge lock">${I.lock}${esc(t("clientPrivate"))}</span>`;

  /* HOME — roulette wheel of categories */
  function renderHome() {
    const cats = D.categories;
    const n = cats.length;
    const R = 98, r = 33, step = 360 / n, pad = 0.45; // pad overlaps neighbours so no seam line shows
    const rad = (d) => (d * Math.PI) / 180;
    const pt = (rr, d) => `${(rr * Math.cos(rad(d))).toFixed(3)} ${(rr * Math.sin(rad(d))).toFixed(3)}`;
    const sectorPath = (a0, a1) =>
      `M${pt(r, a0)} L${pt(R, a0)} A${R} ${R} 0 0 1 ${pt(R, a1)} L${pt(r, a1)} A${r} ${r} 0 0 0 ${pt(r, a0)}Z`;
    const sectors = cats
      .map((c, i) => {
        const mid = -90 + step * i;
        const d = sectorPath(mid - step / 2 - pad, mid + step / 2 + pad);
        const mx = 64 * Math.cos(rad(mid)), my = 64 * Math.sin(rad(mid));
        const lx = (67 * Math.cos(rad(mid))).toFixed(2), ly = (67 * Math.sin(rad(mid))).toFixed(2);
        const count = projectsOf(c.id).length;
        return `<a class="sec" href="#/c/${c.id}" data-cat="${c.id}" style="--c:${c.color};--dx:${(Math.cos(rad(mid)) * 3).toFixed(2)}px;--dy:${(Math.sin(rad(mid)) * 3).toFixed(2)}px;--i:${i}" aria-label="${esc(L(c.title))} (${count})">
            <g class="sg">
              <clipPath id="clip-${c.id}"><path d="${d}"/></clipPath>
              <g clip-path="url(#clip-${c.id})">
                <image href="${c.wheel || c.cover}" x="${(mx - 60).toFixed(2)}" y="${(my - 60).toFixed(2)}" width="120" height="120" preserveAspectRatio="xMidYMid slice"/>
                <path class="shade" d="${d}"/>
                <path class="tint" d="${d}"/>
              </g>
              <text class="lbl" x="${lx}" y="${ly}" text-anchor="middle">
                <tspan class="tt" x="${lx}" dy="0">${esc(L(c.title))}</tspan>
                <tspan class="cd" x="${lx}" dy="7">${count} ${esc(t("projects"))}</tspan>
              </text>
            </g>
          </a>`;
      })
      .join("");
    views.home.innerHTML = `
      <section class="home">
        <div class="hub" id="hub">
          <svg class="wheel" viewBox="-100 -100 200 200" role="navigation" aria-label="${esc(t("categories"))}">
            <defs>
              <radialGradient id="wheelShade" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${R}">
                <stop offset="0.33" stop-color="#000" stop-opacity="0.72"/>
                <stop offset="0.62" stop-color="#000" stop-opacity="0.18"/>
                <stop offset="1" stop-color="#000" stop-opacity="0.5"/>
              </radialGradient>
            </defs>
            ${sectors}
          </svg>
          <div class="hub-center">
            <div class="hub-logo"><img src="assets/img/brand/logo_white.png" alt="INECT" width="600" height="600"></div>
            <div class="hub-readout" aria-hidden="true"><span class="ttl"></span><span class="cnt"></span></div>
          </div>
        </div>
        <div class="home-copy"><p>${esc(t("homeIntro"))}</p></div>
        <div class="home-meta">${D.projects.length} ${esc(t("projects"))}<br>${esc(t("location"))}</div>
      </section>`;

    const hub = $("#hub");
    const ro = $(".hub-readout", hub);
    hub.querySelectorAll(".sec").forEach((a) => {
      const c = catById(a.dataset.cat);
      const enter = () => {
        hub.classList.add("hovering");
        setCatColor(c.color);
        $(".ttl", ro).textContent = L(c.title);
        $(".cnt", ro).textContent = `${projectsOf(c.id).length} ${t("projects")}`;
      };
      const leave = () => {
        hub.classList.remove("hovering");
        setCatColor("#ffffff");
      };
      a.addEventListener("mouseenter", enter);
      a.addEventListener("focus", enter);
      a.addEventListener("mouseleave", leave);
      a.addEventListener("blur", leave);
    });
  }

  /* CATEGORY */
  function renderCat(id) {
    const c = catById(id);
    if (!c) return go("#/");
    setCatColor(c.color);
    markNav(id);
    const list = projectsOf(id);
    const cards = list
      .map(
        (p) => `<article class="card">
          <a href="#/p/${p.id}">
            <div class="media"><img src="${p.cover}" alt="" loading="lazy" decoding="async"></div>
            <div class="meta"><h3>${esc(L(p.title))}</h3><span class="yr">${esc(p.year)}</span></div>
            <p class="type">${esc(L(p.type))}</p>
            ${p.summary ? `<p class="sum">${esc(L(p.summary))}</p>` : ""}
          </a></article>`
      )
      .join("");
    const switcher = D.categories
      .map((x) => `<a href="#/c/${x.id}" class="${x.id === id ? "on" : ""}" ${x.id === id ? 'aria-current="page"' : ""}>${esc(L(x.title))}<span>${projectsOf(x.id).length}</span></a>`)
      .join("");
    views.cat.innerHTML = `
      <section class="page-head"><div class="wrap">
        <a class="back" href="#/">${I.left}${esc(t("backHome"))}</a>
        <div class="head-grid">
          <h1>${esc(L(c.title))}</h1>
          <div class="head-side">
            <p class="lead">${esc(L(c.lead))}</p>
            <ul class="chips">${(c.skills || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          </div>
        </div>
      </div></section>
      <div class="wrap">
        <nav class="cat-switch" aria-label="${esc(t("categories"))}">${switcher}</nav>
        <div class="grid">${cards}</div>
      </div>
      ${ctaBlock()}`;
  }

  /* PROJECT */
  function renderProject(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return go("#/");
    const c = catById(p.cat);
    setCatColor(c.color);
    markNav(c.id);
    const siblings = projectsOf(p.cat);
    const next = siblings[(siblings.indexOf(p) + 1) % siblings.length];
    const body = L(p.body) ? L(p.body).split("\n\n").map((para) => `<p>${esc(para)}</p>`).join("") : "";
    const feats = (p.features || []).map((f) => `<li><h4>${esc(L(f.t))}</h4><p>${esc(L(f.d))}</p></li>`).join("");
    const sizes = gallerySizes(p.gallery || []);
    const gal = (p.gallery || [])
      .map((g, i) => {
        const src = typeof g === "string" ? g : g.src;
        const cap = typeof g === "string" ? "" : L(g.cap);
        return `<figure class="${sizes[i]}" data-i="${i}"><img src="${src}" alt="${esc(cap || L(p.title))}" loading="lazy" decoding="async">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`;
      })
      .join("");

    views.project.innerHTML = `
      <section class="page-head d-head"><div class="wrap">
        <a class="back" href="#/c/${c.id}">${I.left}${esc(L(c.title))}</a>
        <div class="head-grid">
          <div>
            <h1>${esc(L(p.title))}</h1>
            <div class="badges">${privateBadge()}<span class="badge">${esc(L(p.type))}</span></div>
          </div>
          ${p.summary ? `<p class="lead">${esc(L(p.summary))}</p>` : ""}
        </div>
      </div></section>
      <div class="wrap">
        <figure class="d-cover"><img src="${p.hero || p.cover}" alt="${esc(L(p.title))}" decoding="async"></figure>
        <dl class="facts">
          <div><dt>${esc(t("client"))}</dt><dd class="private">${I.lock}${esc(t("clientPrivate"))}</dd></div>
          <div><dt>${esc(t("category"))}</dt><dd>${esc(L(p.type))}</dd></div>
          <div><dt>${esc(t("platform"))}</dt><dd>${esc(L(p.platform))}</dd></div>
          <div><dt>${esc(t("year"))}</dt><dd>${esc(p.year)}</dd></div>
        </dl>
        ${body ? `<section class="d-sec"><h2>${esc(t("overview"))}</h2><div class="prose">${body}</div></section>` : ""}
        ${feats ? `<section class="d-sec"><h2>${esc(t("highlights"))}</h2><ul class="feat-list">${feats}</ul></section>` : ""}
        <section class="d-sec"><h2>${esc(t("stack"))}</h2><ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></section>
        ${gal ? `<div class="gallery">${gal}</div>` : ""}
      </div>
      ${next && next !== p ? `<a class="next-proj" href="#/p/${next.id}"><div class="wrap"><small>${esc(t("nextProject"))}</small><b>${esc(L(next.title))}</b>${I.right}</div></a>` : ""}
      ${ctaBlock()}`;

    renderRail(p, c, siblings);
    views.project.querySelectorAll(".gallery figure").forEach((f) => {
      f.addEventListener("click", () => openLightbox(p.gallery.map((g) => (typeof g === "string" ? g : g.src)), +f.dataset.i));
    });
    $(".d-cover", views.project).addEventListener("click", () => openLightbox([p.hero || p.cover], 0));
  }

  /* Gallery grid has 6 columns. Explicit wide / portrait / tall sizes are kept and the
     other images are laid out so every row is filled: 1 → wide, 2 → halves, 3 → thirds … */
  function gallerySizes(list) {
    const given = list.map((g) => (typeof g === "string" ? "" : g.size || ""));
    const narrow = (s) => s === "portrait" || s === "tall"; // span 2 of 6
    const out = given.map((s) => (s === "wide" || narrow(s) ? s : ""));
    const planRun = (idx) => {
      const n = idx.length;
      const plan = n === 1 ? ["wide"] : n % 2 === 0 ? Array(n).fill("") : [...Array(n - 3).fill(""), "third", "third", "third"];
      idx.forEach((k, q) => (out[k] = plan[q]));
    };
    let seg = [];
    const flush = () => {
      if (!seg.length) return;
      const normals = seg.filter((k) => !narrow(given[k]));
      const talls = seg.length - normals.length;
      const need = (3 - (talls % 3)) % 3;
      if (talls && need && normals.length >= need) {
        const firstTall = seg.find((k) => narrow(given[k]));
        const before = normals.filter((k) => k < firstTall);
        const thirds = before.length >= need ? before.slice(-need) : normals.slice(0, need);
        thirds.forEach((k) => (out[k] = "third"));
        planRun(normals.filter((k) => !thirds.includes(k)));
      } else {
        planRun(normals);
        if (talls === 1 && !normals.length) out[seg[0]] += " solo";
        if (talls === 2 && !normals.length) { out[seg[0]] += " pair-a"; out[seg[1]] += " pair-b"; }
      }
      seg = [];
    };
    given.forEach((s, k) => (s === "wide" ? flush() : seg.push(k)));
    flush();
    return out;
  }

  /* right-hand project rail: jump between projects of the same category */
  const rail = document.createElement("nav");
  rail.id = "rail";
  rail.className = "rail";
  document.body.appendChild(rail);
  function renderRail(p, c, siblings) {
    rail.setAttribute("aria-label", L(c.title));
    rail.innerHTML = `<ol>${siblings
      .map(
        (s) => `<li><a href="#/p/${s.id}" class="${s.id === p.id ? "on" : ""}" ${s.id === p.id ? 'aria-current="page"' : ""}>
          <img src="${s.cover}" alt="" loading="lazy" decoding="async">
          <span class="tip">${esc(L(s.title))}</span>
        </a></li>`
      )
      .join("")}</ol>`;
    document.body.classList.add("has-rail");
    const on = rail.querySelector("a.on");
    if (on && matchMedia("(max-width: 860px)").matches) on.scrollIntoView({ block: "nearest", inline: "center" });
  }
  const hideRail = () => document.body.classList.remove("has-rail");

  function ctaBlock() {
    const svc = ["svcGame", "svcProgram", "svcKiosk", "svcWeb"]
      .map((k) => `<li><b>${esc(t(k))}</b><span>${esc(t(k + "D"))}</span></li>`)
      .join("");
    return `<section class="cta"><div class="wrap">
      <div class="cta-main">
        <h2>${esc(t("ctaTitle"))}</h2>
        <p>${esc(t("ctaBody"))}</p>
        <div class="cta-actions">
          <button class="btn primary" type="button" data-open-contact>${esc(t("ctaButton"))}</button>
          <a class="btn ghost" href="#/">${esc(t("ctaAll"))}</a>
        </div>
      </div>
      <ul class="services">${svc}</ul>
    </div></section>`;
  }

  /* ---------- router ---------- */
  let lastKey = "";
  function route(force) {
    const h = location.hash.replace(/^#/, "") || "/";
    const [, kind, id] = h.split("/");
    const key = `${kind}/${id}`;
    if (key === lastKey && !force) return;
    lastKey = key;
    if (kind !== "p") hideRail();
    if (kind === "c") {
      show("cat");
      renderCat(id);
    } else if (kind === "p") {
      show("project");
      renderProject(id);
    } else {
      show("home");
      markNav(null);
      setCatColor("#ffffff");
      renderHome();
    }
    if (!force) window.scrollTo({ top: 0, behavior: "instant" });
  }
  function go(h) {
    location.hash = h;
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  let lbList = [], lbIdx = 0;
  function openLightbox(list, i) {
    lbList = list;
    lbIdx = i;
    paintLb();
    lb.classList.add("open");
    lb.classList.toggle("single", list.length < 2);
  }
  function paintLb() {
    $("img", lb).src = lbList[lbIdx];
    $(".lb-count", lb).textContent = `${lbIdx + 1} / ${lbList.length}`;
  }
  const lbStep = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; paintLb(); };
  lb.innerHTML = `<img alt=""><button class="lb-close" type="button" aria-label="${esc(t("close"))}">${I.x}</button><button class="lb-prev" type="button" aria-label="prev">${I.left}</button><button class="lb-next" type="button" aria-label="next">${I.right}</button><div class="lb-count"></div>`;
  lb.addEventListener("click", (e) => {
    if (e.target.closest(".lb-prev")) return lbStep(-1);
    if (e.target.closest(".lb-next")) return lbStep(1);
    if (e.target.tagName !== "IMG") lb.classList.remove("open");
  });

  /* ---------- global events ---------- */
  const langWrap = $(".lang");
  $("#langBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    langWrap.classList.toggle("open");
    $("#langBtn").setAttribute("aria-expanded", langWrap.classList.contains("open"));
  });
  $("#langMenu").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    langWrap.classList.remove("open");
    setLang(b.dataset.lang);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".lang")) langWrap.classList.remove("open");
    if (e.target.closest("[data-open-contact]") || e.target.closest("#contactBtn")) $("#contactModal").classList.add("open");
    if (e.target.closest("[data-close]") || e.target.id === "contactModal") $("#contactModal").classList.remove("open");
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      navigator.clipboard?.writeText(cp.dataset.copy);
      cp.textContent = t("copied");
      setTimeout(() => (cp.textContent = t("copy")), 1600);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lb.classList.remove("open");
      $("#contactModal").classList.remove("open");
      langWrap.classList.remove("open");
    }
    if (lb.classList.contains("open")) {
      if (e.key === "ArrowLeft") lbStep(-1);
      if (e.key === "ArrowRight") lbStep(1);
    }
  });
  addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 24), { passive: true });
  addEventListener("hashchange", () => route(false));

  document.documentElement.lang = lang;
  renderChrome();
  route(true);
})();
