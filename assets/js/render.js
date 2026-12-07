/* =====================================================================
   RENDER — membaca content/data.js lalu membangun halaman (2 bahasa).
   Tidak perlu diubah untuk mengganti konten.
   Untuk menambah TIPE section baru: buat fungsi di objek `R` di bawah.
   ===================================================================== */
{
  const D = window.PORTFOLIO || {};
  const $ = (s, el = document) => el.querySelector(s);
  const LANGS = (D.languages && D.languages.length ? D.languages : [{ code: "id", label: "ID" }]).map(l => l.code);
  let lang = LANGS[0];

  // Ambil teks sesuai bahasa: "teks" atau { id: "...", en: "..." }
  const t = v => (v && typeof v === "object" && !Array.isArray(v))
    ? (v[lang] ?? LANGS.map(c => v[c]).find(x => x != null) ?? "") : (v ?? "");
  // Semua teks di-escape supaya aman
  const esc = v => String(t(v)).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const words = v => esc(v).split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
  const ui = k => (D.ui || {})[k];
  const isLight = hex => {
    const m = /^#?([\da-f]{6})$/i.exec(hex || ""); if (!m) return false;
    const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
  };
  const cover = p => `<div class="cover${isLight(p.color) ? " cover--light" : ""}" style="background:${esc(p.color || "#1d1d1f")}">
      ${p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">` : `<span>${esc(p.title)}</span>`}</div>`;
  const ext = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  const arrow = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" stroke-width="1.4"/></svg>`;

  /* ---------- Penyaji per tipe section ---------- */
  const R = {
    marquee: s => `<div class="marquee" aria-label="${esc((s.items || []).map(t).join(", "))}">
        <div class="marquee__track">${[0, 1].map(() => (s.items || []).map(i => `<span class="marquee__item">${esc(i)}</span>`).join("")).join("")}</div></div>`,

    projects: s => `<section class="sec" id="${esc(s.id)}">
        <div class="sec__head"><h2 class="sec__title">${esc(s.title)}</h2><span class="sec__note">${esc(s.note)}</span></div>
        <ul class="projects">${(s.items || []).map((p, i) => `
          <li class="proj" data-i="${i}">
            <a href="${esc(p.link || "#")}"${ext(t(p.link))}>
              <div class="proj__cover">${cover(p)}</div>
              <h3 class="proj__title">${esc(p.title)}</h3>
              <div class="proj__info">${esc(p.category)}<p>${esc(p.description)}</p></div>
              <div class="proj__year">${esc(p.year)}<span class="arrow">${arrow}</span></div>
            </a></li>`).join("")}
        </ul></section>`,

    experience: s => `<section class="sec" id="${esc(s.id)}">
        <div class="sec__head"><h2 class="sec__title">${esc(s.title)}</h2><span class="sec__note">${(s.items || []).length} ${esc(ui("positions"))}</span></div>
        <div class="exp">${(s.items || []).map(j => `
          <article class="job">
            <div class="job__meta"><span>${esc(j.period)}</span><span>${esc(j.location)}</span></div>
            <div class="job__head"><span>${esc(j.role)}</span><span>${esc(j.company)}</span></div>
            <p>${esc(j.description)}</p>
          </article>`).join("")}
        </div></section>`,

    skills: s => {
      const yrs = s.startYear ? new Date().getFullYear() - Number(s.startYear) : 0;
      return `<section class="sec" id="${esc(s.id)}">
        <div class="sec__head"><h2 class="sec__title">${esc(s.title)}</h2></div>
        <div class="skills">
          <div class="years">${yrs ? `<span data-years="${yrs}">${yrs}</span>+<small>${esc(ui("yearsLabel"))}<br>${esc(ui("since"))} ${esc(s.startYear)}</small>` : ""}</div>
          <div class="groups">${(s.groups || []).map(g => `
            <div class="group"><h3>${esc(g.title)}</h3><ul>${(g.items || []).map(i => `<li><span>${esc(i)}</span></li>`).join("")}</ul></div>`).join("")}
          </div>
        </div></section>`;
    },

    contact: s => `<section class="sec contact" id="${esc(s.id)}">
        <div class="sec__head"><h2 class="sec__title">${esc(ui("contact"))}</h2></div>
        <p class="contact__title">${String(t(s.title)).split(/(?<=[.?!])\s+/).map(line => `<span class="line">${words(line)}</span>`).join("")}</p>
        ${s.cta && t(s.cta.url) ? `<a class="cta magnetic" href="${esc(s.cta.url)}"${ext(t(s.cta.url))}>${esc(s.cta.label)} ${arrow}</a>` : ""}
        <div class="contact__grid">
          ${t(s.email) ? `<div><h3>${esc(ui("email"))}</h3><a class="link" href="mailto:${esc(s.email)}">${esc(s.email)}</a></div>` : ""}
          ${t(s.phone) ? `<div><h3>${esc(ui("phone"))}</h3><a class="link" href="tel:${esc(String(t(s.phone)).replace(/[^\d+]/g, ""))}">${esc(s.phone)}</a></div>` : ""}
          <div><h3>${esc(ui("other"))}</h3><ul>${(s.links || []).map(l => `<li><a class="link" href="${esc(l.url)}"${ext(t(l.url))}>${esc(l.label)} ↗</a></li>`).join("")}</ul></div>
        </div></section>`
  };

  /* ---------- Bangun seluruh halaman dalam satu bahasa ---------- */
  function render(code) {
    lang = LANGS.includes(code) ? code : LANGS[0];
    document.documentElement.lang = lang;
    const site = D.site || {}, hero = D.hero || {};
    document.title = t(site.title) || document.title;

    $("[data-site-label]").textContent = t(site.label) || "Portfolio";
    $("[data-domain]").textContent = t(site.domain);
    const setText = (sel, v) => { const el = $(sel); if (el) el.textContent = v; };
    setText("[data-loader-name]", [t(hero.firstName), t(hero.lastName)].join(" "));
    setText(".cursor__label", t(ui("view")));
    $("[data-nav]").innerHTML = (D.nav || []).map(n => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join("")
      + (site.cvFile ? `<a href="${esc(site.cvFile)}" target="_blank" rel="noopener">${esc(ui("downloadCv"))} ↓</a>` : "");
    $("[data-lang]").innerHTML = LANGS.length > 1 ? (D.languages || []).map(l =>
      `<button type="button" data-lang-code="${esc(l.code)}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join("<span>/</span>") : "";

    $("[data-hero]").innerHTML = `
      <div class="hero__text">
        <h1 class="hero__name"><span class="line">${words(hero.firstName)}</span><span class="line">${words(hero.lastName)}</span></h1>
        <p class="hero__role"><span>${(hero.roles || []).map(esc).join(" • ")}</span></p>
        ${t(hero.intro) ? `<p class="hero__intro">${esc(hero.intro)}</p>` : ""}
      </div>
      <figure class="hero__photo">${hero.photo ? `<img src="${esc(hero.photo)}" alt="${esc(hero.firstName)}">` : ""}</figure>
      <div class="hero__meta">
        <span>${esc(hero.location)}</span>
        ${t(hero.availability) ? `<span><i class="dot"></i>${esc(hero.availability)}</span>` : ""}
        <span>${esc(ui("scroll"))}</span>
      </div>`;

    $("[data-sections]").innerHTML = (D.sections || [])
      .filter(s => !s.hidden && R[s.type])
      .map(s => R[s.type](s)).join("");

    $("[data-footer]").innerHTML = `<span>${esc((D.footer || {}).text)}</span>${t(site.domain) ? `<span>${esc(site.domain)}</span>` : ""}<button type="button" data-top>${esc(ui("backToTop"))}</button>`;

    const proj = (D.sections || []).find(s => s.type === "projects" && !s.hidden);
    $("[data-preview]").innerHTML = proj ? proj.items.map(cover).join("") : "";
  }

  /* ---------- Pilih bahasa awal: pilihan terakhir → data.js → browser ---------- */
  const saved = (() => { try { return localStorage.getItem("lang"); } catch { return null; } })();
  const browser = (navigator.language || "").slice(0, 2).toLowerCase();
  const start = [saved, D.defaultLanguage !== "auto" && D.defaultLanguage, browser].find(c => c && LANGS.includes(c)) || LANGS[0];
  render(start);

  /* ---------- Ganti bahasa (animasi diatur di animations.js bila tersedia) ---------- */
  window.Site = {
    get lang() { return lang; },
    render,
    setLang(code) {
      if (code === lang || !LANGS.includes(code)) return;
      try { localStorage.setItem("lang", code); } catch {}
      window.SiteAnim ? window.SiteAnim.switchLang(code) : render(code);
    }
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang-code]");
    if (b) window.Site.setLang(b.dataset.langCode);
    if (e.target.closest("[data-top]")) window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
