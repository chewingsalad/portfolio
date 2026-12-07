/* =====================================================================
   ANIMASI — GSAP + ScrollTrigger
   Atur kecepatan global lewat SPEED (1 = normal, 0.8 = lebih cepat).
   ===================================================================== */
{
  const SPEED = 1;
  const EASE = "expo.out";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const loader = $(".loader");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const done = () => { document.body.classList.remove("is-loading"); loader && loader.remove(); };

  /* Klik menu: scroll halus dengan jarak header (berlaku dengan atau tanpa GSAP) */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    const t = a && a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
    if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 64, behavior: reduce ? "auto" : "smooth" }); }
  });

  if (!window.gsap || reduce) {
    done();
  } else {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: EASE, duration: 0.9 * SPEED });
    const fine = matchMedia("(pointer: fine)").matches;
    let ctx;

    /* ===== Semua animasi yang terikat ke isi halaman (dibangun ulang saat ganti bahasa) ===== */
    function build(intro) {
      ctx = gsap.context(() => {
        /* ---------- Hero ---------- */
        if (intro) {
          gsap.set(".hero__name .w, .hero__role span", { yPercent: 110 });
          gsap.set(".hero__intro, .top__nav a, .top__label, .top__right", { opacity: 0, y: 14 });
          gsap.set(".hero__photo", { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(".hero__photo img", { scale: 1.35 });
          gsap.set(".top", { "--line": 0 });
          gsap.set(".hero__meta > *", { opacity: 0, y: 10 });

          const count = { v: 0 }, out = $("[data-count]");
          gsap.timeline()
            .to(count, { v: 100, duration: 0.9 * SPEED, ease: "power2.inOut", onUpdate: () => out.textContent = Math.round(count.v) })
            .to(loader, { yPercent: -100, duration: 0.75 * SPEED, ease: "expo.inOut", onComplete: done })
            .addLabel("in", "-=0.35")
            .to(".top", { "--line": 1, duration: 1.1 * SPEED }, "in")
            .to(".top__label, .top__nav a, .top__right", { opacity: 1, y: 0, stagger: 0.04, duration: 0.6 * SPEED }, "in")
            .to(".hero__name .w", { yPercent: 0, stagger: 0.07, duration: 1.0 * SPEED }, "in")
            .to(".hero__photo", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1 * SPEED, ease: "expo.inOut" }, "in")
            .to(".hero__photo img", { scale: 1, duration: 1.5 * SPEED }, "in+=0.1")
            .to(".hero__role span", { yPercent: 0, duration: 0.8 * SPEED }, "in+=0.25")
            .to(".hero__intro", { opacity: 1, y: 0, duration: 0.8 * SPEED }, "in+=0.35")
            .to(".hero__meta > *", { opacity: 1, y: 0, stagger: 0.06, duration: 0.6 * SPEED }, "in+=0.4");
        } else {
          // Setelah ganti bahasa: teks baru naik cepat
          gsap.timeline({ defaults: { duration: 0.7 * SPEED } })
            .from(".top__nav a", { yPercent: 100, opacity: 0, stagger: 0.03 }, 0)
            .from(".hero__name .w", { yPercent: 110, stagger: 0.05 }, 0)
            .from(".hero__role span", { yPercent: 110 }, 0.1)
            .from(".hero__intro, .hero__meta > *", { opacity: 0, y: 12, stagger: 0.04 }, 0.15);
        }

        /* Parallax foto + nama memudar saat scroll */
        gsap.to(".hero__photo img", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero__text", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });

        /* ---------- Marquee: jalan terus, makin cepat & berbalik arah mengikuti scroll ---------- */
        $$(".marquee__track").forEach(track => {
          const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 26, repeat: -1 });
          ScrollTrigger.create({
            trigger: track, start: "top bottom", end: "bottom top",
            onUpdate: self => {
              const dir = self.direction, boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
              gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
              gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2 });
            }
          });
        });

        /* ---------- Garis judul section menggambar diri ---------- */
        $$(".sec__head").forEach(h => gsap.fromTo(h, { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.1 * SPEED, ease: "expo.inOut", scrollTrigger: { trigger: h, start: "top 90%" } }));

        /* ---------- Reveal umum ---------- */
        const reveal = (targets, y = 48) => {
          gsap.set(targets, { opacity: 0 });
          ScrollTrigger.batch(targets, {
            start: "top 88%", once: true,
            onEnter: els => gsap.fromTo(els, { y, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.9 * SPEED, overwrite: true })
          });
        };
        reveal(".proj"); reveal(".job"); reveal(".group", 30); reveal(".contact__grid > div", 24); reveal(".cta", 24);

        /* ---------- Angka tahun berhitung ---------- */
        $$("[data-years]").forEach(el => {
          const n = +el.dataset.years, o = { v: 0 };
          el.textContent = "0";
          gsap.to(o, { v: n, duration: 1.4 * SPEED, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true }, onUpdate: () => el.textContent = Math.round(o.v) });
        });

        /* ---------- Judul kontak per kata ---------- */
        gsap.set(".contact__title .w", { yPercent: 110 });
        ScrollTrigger.create({ trigger: ".contact__title", start: "top 85%", once: true,
          onEnter: () => gsap.to(".contact__title .w", { yPercent: 0, stagger: 0.05, duration: 1 * SPEED }) });

        /* ---------- Desktop: preview karya & tombol magnetis ---------- */
        if (fine) {
          $$(".magnetic, .arrow").forEach(el => {
            const mx = gsap.quickTo(el, "x", { duration: 0.5, ease: "elastic.out(1,0.4)" });
            const my = gsap.quickTo(el, "y", { duration: 0.5, ease: "elastic.out(1,0.4)" });
            const host = el.closest("a") || el;
            host.addEventListener("pointermove", e => {
              const r = el.getBoundingClientRect();
              mx((e.clientX - r.left - r.width / 2) * 0.35); my((e.clientY - r.top - r.height / 2) * 0.35);
            });
            host.addEventListener("pointerleave", () => { mx(0); my(0); });
          });
        }
      });
    }

    /* ===== Kursor & preview melayang (dipasang sekali) ===== */
    if (fine) {
      const cur = $(".cursor"), label = $(".cursor__label"), prev = $(".preview");
      const cx = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" });
      const cy = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
      const px = gsap.quickTo(prev, "x", { duration: 0.6, ease: "power3" });
      const py = gsap.quickTo(prev, "y", { duration: 0.6, ease: "power3" });
      gsap.set(prev, { xPercent: -50, yPercent: -50 });
      /* Cek elemen di bawah kursor saat mouse bergerak DAN saat halaman di-scroll,
         supaya preview karya & kursor "Lihat" hanya aktif di atas daftar Karya. */
      let x = -1, y = -1, active = -1, mode = "", raf = 0;
      const update = () => {
        raf = 0;
        const el = x < 0 ? null : document.elementFromPoint(x, y);
        const li = el && el.closest(".proj"), a = el && el.closest("a, button");
        const i = li ? +li.dataset.i : -1;
        if (i !== active) {
          active = i;
          if (i >= 0) {
            $$(".preview .cover").forEach((c, k) => c.classList.toggle("on", k === i));
            gsap.to(prev, { opacity: 1, scale: 1, duration: 0.5, overwrite: "auto" });
          } else {
            gsap.to(prev, { opacity: 0, scale: 0.6, duration: 0.3, overwrite: "auto" });
          }
        }
        const m = li ? "proj" : a ? "link" : "";
        if (m !== mode) {
          mode = m;
          gsap.to(cur, { scale: m === "proj" ? 6 : m === "link" ? 3 : 1, duration: 0.35, ease: "power3", overwrite: "auto" });
          gsap.to(label, { opacity: m === "proj" ? 1 : 0, duration: 0.2, overwrite: "auto" });
        }
      };
      const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
      addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; cx(x); cy(y); px(x); py(y); queue(); });
      addEventListener("scroll", queue, { passive: true });
      document.addEventListener("pointerleave", () => { x = y = -1; queue(); });
      window.SiteAnim_reset = () => { active = -1; mode = ""; queue(); };
    }

    /* ===== Ganti bahasa: pudar cepat → render ulang → animasi masuk ===== */
    let busy = false;
    window.SiteAnim = {
      switchLang(code) {
        if (busy) return; busy = true;
        const parts = ["main", ".top__nav", ".foot"];
        gsap.to(parts, { opacity: 0, y: -8, duration: 0.22 * SPEED, ease: "power2.in", onComplete() {
          const y = scrollY;
          ctx && ctx.revert();
          gsap.set(".preview", { opacity: 0 });
          window.Site.render(code);
          window.scrollTo(0, y);
          build(false);
          ScrollTrigger.refresh();
          window.SiteAnim_reset && window.SiteAnim_reset();
          gsap.to(parts, { opacity: 1, y: 0, duration: 0.45 * SPEED, ease: "power3.out", onComplete: () => { busy = false; } });
        } });
      }
    };

    build(true);
    addEventListener("load", () => ScrollTrigger.refresh());
  }
}
