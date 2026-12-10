/* Renders content from data.js and runs the hero attitude indicator. */
(function () {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  const CATEGORY_NAMES = { uav: "UAV & control", embedded: "Embedded & hardware", ai: "Full-stack & AI" };
  const LINK_LABELS = { code: "Source code", demo: "Live demo", paper: "Read paper", video: "Watch video", doi: "DOI", instagram: "Instagram" };

  const icon = {
    ext: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 2h5v5M14 2 7 9"/></svg>',
    lock: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>',
    medal: '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="10" r="4"/><path d="M5.5 6.8 3.5 2h3L8 5.2 9.5 2h3l-2 4.8"/></svg>'
  };

  function linksHTML(links = {}, isPrivate = false) {
    const out = [];
    for (const [key, url] of Object.entries(links)) {
      if (!url) continue;
      out.push(`<a class="plink" href="${esc(url)}" target="_blank" rel="noopener">${LINK_LABELS[key] || esc(key)}${icon.ext}</a>`);
    }
    if (isPrivate && !links.code) out.push(`<span class="plink plink-muted">${icon.lock}Private repository</span>`);
    return out.length ? `<div class="plinks">${out.join("")}</div>` : "";
  }

  const tagsHTML = (tags = []) =>
    `<ul class="tags" aria-label="Technologies">${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

  /* ---------- Education ---------- */
  function renderEducation() {
    const el = $("#education-list");
    if (!el) return;
    el.innerHTML = D.education.map((e) => `
      <li>
        <p class="edu-period">${esc(e.period)}</p>
        <div>
          <h4>${esc(e.degree)}</h4>
          <p class="edu-school">${esc(e.school)}</p>
          ${e.note ? `<p class="edu-note">${esc(e.note)}</p>` : ""}
        </div>
      </li>`).join("");
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const el = $("#skills-grid");
    if (!el) return;
    el.innerHTML = D.skills.map((g) => `
      <div class="skill-group">
        <h4>${esc(g.domain)}</h4>
        <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>`).join("");
  }

  /* ---------- Projects ---------- */
  function projectCard(p) {
    const cats = p.categories.map((c) => `<li>${CATEGORY_NAMES[c]}</li>`).join("");
    return `
      <article class="project ${p.featured ? "project-featured" : "project-repo"}" data-cats="${p.categories.join(" ")}">
        <div class="project-id">
          <ul class="project-cats" aria-label="Categories">${cats}</ul>
          <h4 class="project-title">${esc(p.title)}</h4>
        </div>
        <div class="project-body">
          <p class="project-summary">${esc(p.summary)}</p>
          ${p.achievement ? `<p class="project-win">${icon.medal}<span>${esc(p.achievement)}</span></p>` : ""}
          ${tagsHTML(p.tags)}
          ${linksHTML(p.links, p.private)}
        </div>
      </article>`;
  }

  function renderProjects() {
    const grid = $("#project-grid");
    if (!grid) return;
    const featured = D.projects.filter((p) => p.featured);
    const repos = D.projects.filter((p) => !p.featured);
    grid.innerHTML = `
      <div class="featured-grid">${featured.map(projectCard).join("")}</div>
      <div class="repo-block">
        <div class="repo-head">
          <h3 class="sub-title">More from GitHub</h3>
          <a class="text-link" href="${esc(D.github)}" target="_blank" rel="noopener">All repositories${icon.ext}</a>
        </div>
        <div class="repo-grid">${repos.map(projectCard).join("")}</div>
      </div>`;
  }

  function setupFilters() {
    const buttons = document.querySelectorAll(".filter");
    const empty = $("#project-empty");
    buttons.forEach((btn) => btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      let shown = 0;
      document.querySelectorAll(".project").forEach((card) => {
        const match = f === "all" || card.dataset.cats.split(" ").includes(f);
        card.hidden = !match;
        if (match) shown++;
      });
      // Hide the GitHub block heading when none of its cards match
      const block = $(".repo-block");
      if (block) block.hidden = !block.querySelector(".project:not([hidden])");
      if (empty) empty.hidden = shown > 0;
    }));
  }

  /* ---------- Publications ---------- */
  function renderPublications() {
    const el = $("#pub-list");
    if (!el) return;
    el.innerHTML = D.publications.map((p) => `
      <li class="pub">
        <p class="pub-year">${esc(p.year)}</p>
        <div>
          <h3 class="pub-title">${esc(p.title)}</h3>
          <p class="pub-meta">${esc(p.authors)}. ${esc(p.venue)}.</p>
          ${linksHTML(p.links)}
        </div>
      </li>`).join("");
  }

  /* ---------- Awards (grouped by year) ---------- */
  function renderAwards() {
    const el = $("#awards-list");
    if (!el) return;
    const groups = [];
    D.awards.forEach((a) => {
      let g = groups.find((x) => x.year === a.year);
      if (!g) groups.push((g = { year: a.year, items: [] }));
      g.items.push(a);
    });
    el.innerHTML = groups.map((g) => `
      <section class="award-year" aria-label="${esc(g.year)}">
        <h3>${esc(g.year)}</h3>
        <ul>
          ${g.items.map((a) => `
            <li class="award award-${esc(a.kind)}">
              <p class="award-title">${esc(a.title)}</p>
              ${a.org || a.note ? `<p class="award-note">${[a.org, a.note].filter(Boolean).map(esc).join(". ")}</p>` : ""}
            </li>`).join("")}
        </ul>
      </section>`).join("");
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const el = $("#contact-links");
    if (!el) return;
    el.innerHTML = D.contact.filter((c) => c.href).map((c) => {
      const external = !c.href.startsWith("mailto:");
      return `<li><a href="${esc(c.href)}"${external ? ' target="_blank" rel="noopener"' : ""}>
        <span class="c-label">${esc(c.label)}</span><span class="c-value">${esc(c.value)}</span></a></li>`;
    }).join("");
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Mobile nav ---------- */
  function setupNav() {
    const btn = $(".nav-toggle");
    const nav = $("#site-nav");
    if (!btn || !nav) return;
    const close = () => { btn.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); };
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- Hero attitude indicator ---------- */
  function setupHUD() {
    const horizon = $("#hud-horizon");
    if (!horizon) return;
    const SVGNS = "http://www.w3.org/2000/svg";
    const PX_PER_DEG = 3;

    // Pitch ladder
    const ladder = $("#hud-ladder");
    for (let d = -25; d <= 25; d += 5) {
      if (d === 0) continue;
      const y = -d * PX_PER_DEG;
      const major = d % 10 === 0;
      const w = major ? 26 : 12;
      const line = document.createElementNS(SVGNS, "line");
      line.setAttribute("x1", -w); line.setAttribute("x2", w);
      line.setAttribute("y1", y); line.setAttribute("y2", y);
      ladder.appendChild(line);
      if (major) {
        [-1, 1].forEach((side) => {
          const t = document.createElementNS(SVGNS, "text");
          t.setAttribute("x", side * (w + 9)); t.setAttribute("y", y + 3);
          t.textContent = Math.abs(d);
          ladder.appendChild(t);
        });
      }
    }

    // Roll scale ticks on the bezel
    const scale = $("#hud-rollscale");
    [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].forEach((a) => {
      const major = a % 30 === 0;
      const r1 = 92, r2 = major ? 104 : 99;
      const rad = (a - 90) * Math.PI / 180;
      const l = document.createElementNS(SVGNS, "line");
      l.setAttribute("x1", r1 * Math.cos(rad)); l.setAttribute("y1", r1 * Math.sin(rad));
      l.setAttribute("x2", r2 * Math.cos(rad)); l.setAttribute("y2", r2 * Math.sin(rad));
      scale.appendChild(l);
    });
    const pointer = $(".hud-pointer");

    const out = { roll: $("#ro-roll"), pitch: $("#ro-pitch"), alt: $("#ro-alt") };
    const fmt = (v) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1) + "°";

    function draw(roll, pitch, alt) {
      horizon.setAttribute("transform", `rotate(${-roll}) translate(0 ${pitch * PX_PER_DEG})`);
      pointer.setAttribute("transform", `rotate(${-roll})`);
      out.roll.textContent = fmt(roll);
      out.pitch.textContent = fmt(pitch);
      out.alt.textContent = alt.toFixed(1) + " m";
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { draw(8, 3, 120); return; }

    let roll = 0, pitch = 0, alt = 120;
    let target = { roll: 0, pitch: 0 };
    let lastPointer = -1e9;
    let visible = true;
    let raf = 0;

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      target.roll = nx * 70;
      target.pitch = -ny * 30;
      lastPointer = performance.now();
    }, { passive: true });

    function tick(now) {
      const t = now / 1000;
      if (now - lastPointer > 2500) {
        // Idle: gentle hover with a slow banking drift
        target.roll = 9 * Math.sin(t * 0.45) + 3 * Math.sin(t * 1.3);
        target.pitch = 3 * Math.sin(t * 0.33);
      }
      // First-order low-pass, a stand-in for the estimator smoothing noisy IMU data
      roll += (target.roll - roll) * 0.06;
      pitch += (target.pitch - pitch) * 0.06;
      alt += ((120 + pitch * 0.8 + 1.2 * Math.sin(t * 0.25)) - alt) * 0.04;
      draw(roll, pitch, alt);
      raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    }

    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); })
      .observe($(".hud"));
    document.addEventListener("visibilitychange", start);
    start();
  }

  renderEducation();
  renderSkills();
  renderProjects();
  setupFilters();
  renderPublications();
  renderAwards();
  renderContact();
  setupNav();
  setupHUD();
})();
