/* =====================================================================
   KONTEN WEBSITE — EDIT DI SINI SAJA
   ---------------------------------------------------------------------
   DUA BAHASA
   • Teks yang berbeda per bahasa ditulis seperti ini:
       title: { id: "Karya pilihan", en: "Selected work" }
   • Teks yang sama di kedua bahasa cukup ditulis biasa:
       company: "Adilaya Corp"
   • Bila satu bahasa kosong, website memakai bahasa lainnya.

   ATURAN UMUM
   • Urutan section di website = urutan di array `sections`.
   • Sembunyikan section tanpa menghapus: beri `hidden: true`.
   • Hapus item: hapus satu blok { ... } beserta komanya.
   • Tambah item: salin satu blok { ... }, tempel, lalu ubah isinya.
   • Gambar: taruh di folder assets/img/ lalu tulis path-nya.
   Lihat README.md untuk panduan lengkap.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- Bahasa ---------- */
  languages: [
    { code: "id", label: "ID" },
    { code: "en", label: "EN" }
  ],
  // Bahasa awal untuk pengunjung baru. "auto" = ikuti bahasa browser pengunjung.
  defaultLanguage: "auto",

  /* ---------- Identitas & SEO ---------- */
  site: {
    title: "Oktobrian Kristian Saputra — Graphic Designer & UI/UX",
    // Domain di kanan atas & footer. Kosongkan "" untuk menyembunyikan.
    domain: "",
    label: "Portfolio",
    // Tombol unduh CV di menu. Taruh file PDF di assets/ lalu isi path-nya, atau kosongkan "" untuk menyembunyikan.
    cvFile: ""
  },

  /* ---------- Teks kecil antarmuka ---------- */
  ui: {
    positions: { id: "posisi", en: "positions" },
    yearsLabel: { id: "tahun berkarya", en: "years of work" },
    since: { id: "sejak", en: "since" },
    contact: { id: "Kontak", en: "Contact" },
    email: "Email",
    phone: { id: "Telepon", en: "Phone" },
    other: { id: "Lainnya", en: "Other" },
    scroll: "Scroll ↓",
    backToTop: { id: "Kembali ke atas ↑", en: "Back to top ↑" },
    view: { id: "Lihat", en: "View" },
    downloadCv: { id: "Unduh CV", en: "Download CV" }
  },

  /* ---------- Bagian paling atas (hero) ---------- */
  hero: {
    firstName: "Oktobrian",
    lastName: "Kristian Saputra",
    roles: ["Graphic Designer", "UI/UX"],
    // [TEBAKAN] kalimat pembuka ini belum ada di CV, silakan ganti
    intro: {
      id: "Merancang identitas brand, materi promosi dan antarmuka digital sejak 2014, dari Surakarta untuk klien di mana saja.",
      en: "Designing brand identities, promotional materials and digital interfaces since 2014, from Surakarta for clients anywhere."
    },
    photo: "assets/img/photo.jpg",
    location: "Surakarta City",
    // [TEBAKAN] kosongkan "" bila tidak ingin tampil
    availability: { id: "Terbuka untuk proyek freelance", en: "Available for freelance projects" }
  },

  /* ---------- Menu navigasi (href = id section) ---------- */
  nav: [
    { label: { id: "Karya", en: "Work" }, href: "#work" },
    { label: { id: "Pengalaman", en: "Experience" }, href: "#experience" },
    { label: "Skill", href: "#skills" },
    { label: { id: "Kontak", en: "Contact" }, href: "#contact" }
  ],

  /* ---------- Section-section halaman ----------
     type yang tersedia: "marquee", "projects", "experience", "skills", "contact"  */
  sections: [

    {
      type: "marquee",
      items: ["Branding", "Logo Design", "UI/UX", "Social Media", "Prototyping", "Illustration", "Packaging", "Web Design"]
    },

    {
      id: "work",
      type: "projects",
      title: { id: "Karya pilihan", en: "Selected work" },
      // [TEBAKAN] semua karya di bawah adalah CONTOH berdasarkan pengalaman di CV.
      // Ganti judul, deskripsi, link, dan tambahkan cover: "assets/img/nama-file.jpg"
      note: { id: "Contoh isi — ganti dengan karya asli", en: "Sample content — replace with real work" },
      items: [
        {
          title: "MMG Food & Beverage",
          category: "Branding • Franchise",
          year: { id: "2019 — kini", en: "2019 — now" },
          description: {
            id: "Identitas brand F&B untuk waralaba: logo, booth, perlengkapan, landing page dan materi iklan sosial media.",
            en: "F&B brand identity for a franchise: logo, booth, equipment, landing page and social media ads."
          },
          cover: "",            // contoh: "assets/img/mmg-cover.jpg"
          color: "#1d1d1f",     // warna latar bila belum ada cover
          link: "https://behance.net/oktobrianks"
        },
        {
          title: "Adilaya Corp",
          category: "Social Media • Branding",
          year: "2019",
          description: {
            id: "Konten Instagram dan branding merek makanan yang disiapkan untuk franchise.",
            en: "Instagram content and branding for a food brand built for franchising."
          },
          cover: "",
          color: "#d9d6cf",
          link: "https://behance.net/oktobrianks"
        },
        {
          title: "Craitoria Management",
          category: "Promotion • Layout",
          year: "2017 — 2019",
          description: {
            id: "Desain post sosial media, poster, flyer, menu dan layout tempat acara untuk restoran dan game online.",
            en: "Social media posts, posters, flyers, menus and event layouts for restaurants and online games."
          },
          cover: "",
          color: "#8c8a85",
          link: "https://dribbble.com/oktobrianks"
        },
        {
          title: "Wiwa Clothing",
          category: "Apparel • Marketing",
          year: "2015 — 2017",
          description: {
            id: "Desain artikel pakaian, flyer, post sosial media dan poster untuk event penjualan.",
            en: "Clothing designs, flyers, social media posts and posters for sale events."
          },
          cover: "",
          color: "#2f2f30",
          link: "https://dribbble.com/oktobrianks"
        }
      ]
    },

    {
      id: "experience",
      type: "experience",
      title: { id: "Pengalaman", en: "Experience" },
      items: [
        { period: { id: "Nov 2019 — Sekarang", en: "Nov 2019 — Current" }, location: "Surakarta City",
          role: "Research & Development", company: "MMG Headquaters",
          description: {
            id: "Membuat brand food & beverage untuk franchise, mulai dari logo, peralatan dan material seperti booth, desain landing page hingga materi iklan di sosial media.",
            en: "Create a food and beverage brand with the aim of franchising, starting from logos, tools and materials such as booths, landing page designs to materials for advertising in social media."
          } },
        { period: { id: "Juli 2014 — Sekarang", en: "July 2014 — Current" }, location: "Surakarta City",
          role: "Graphic Designer", company: "Freelance / Remote",
          description: {
            id: "Desain branding untuk company profile korporat, desain website hingga ilustrasi digital.",
            en: "Branding design for corporate company profiles, website design to digital image illustration."
          } },
        { period: { id: "Juli 2019 — Sept 2019", en: "July 2019 — Sept 2019" }, location: "Surakarta City",
          role: "Graphic Designer", company: "Adilaya Corp",
          description: {
            id: "Membuat konten Instagram serta branding merek makanan dengan tujuan franchise.",
            en: "Creating posts for Instagram as well as branding for food trademarks with the aim of franchising."
          } },
        { period: { id: "Mei 2017 — Juni 2019", en: "May 2017 — June 2019" }, location: "Surakarta City",
          role: "Graphic Designer", company: "Craitoria Management",
          description: {
            id: "Desain post sosial media, materi promosi poster atau flyer, menu, dan layout tempat saat event. Bergerak di bidang restoran dan game online.",
            en: "Social media post designs, promotional materials in the form of posters or flyers, menus, and venue layouts during events. The company works in restaurants and online games."
          } },
        { period: { id: "Okt 2015 — April 2017", en: "Oct 2015 — April 2017" }, location: "Surakarta City",
          role: "Graphic Designer", company: "Wiwa Clothing Maker",
          description: {
            id: "Desain beberapa artikel pakaian, materi marketing seperti flyer, post sosial media atau poster untuk event penjualan.",
            en: "Designs for several clothing articles, marketing materials such as flyers, social media posts or poster designs for sale events."
          } },
        { period: { id: "Sept 2014 — Sept 2015", en: "Sept 2014 — Sept 2015" }, location: "Surakarta City",
          role: "Graphic Designer", company: "Xpose Photo Std",
          description: {
            id: "Edit foto untuk pernikahan, wisuda atau event.",
            en: "Photo editing for weddings, graduations or events."
          } }
      ]
    },

    {
      id: "skills",
      type: "skills",
      title: "Skill",
      // Angka besar di samping judul (dihitung otomatis dari tahun mulai). Kosongkan startYear: "" untuk menyembunyikan.
      startYear: 2014,
      groups: [
        { title: "Design", items: ["Adobe Photoshop", "Coreldraw", "Procreate", "Logo & Branding Design"] },
        { title: "Digital", items: ["UI / UX Design", "Prototyping", "Figma", "Elementor Pro"] },
        { title: { id: "Bahasa", en: "Languages" }, items: [
          { id: "Indonesia — Native/Bilingual", en: "Indonesian — Native/Bilingual" },
          { id: "Inggris — Percakapan", en: "English — Conversational" }
        ] },
        { title: { id: "Zona waktu", en: "Timezone" }, items: ["GMT +7 Indonesia"] }
      ]
    },

    {
      id: "contact",
      type: "contact",
      // Kalimat dipecah per titik ". " menjadi baris
      title: { id: "Punya proyek? Mari ngobrol.", en: "Have a project? Let's talk." },
      email: "oktobrianks@gmail.com",
      // Isi nomor untuk menampilkan kolom telepon, kosongkan "" untuk menyembunyikan.
      phone: "",
      // Tombol besar di bawah judul kontak. Hapus blok cta untuk menyembunyikan.
      // url bisa "mailto:...", "https://wa.me/62..." atau link lain.
      cta: {
        label: { id: "Kirim email", en: "Send an email" },
        url: "mailto:oktobrianks@gmail.com"
      },
      links: [
        { label: "Behance", url: "https://behance.net/oktobrianks" },
        { label: "Dribbble", url: "https://dribbble.com/oktobrianks" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/oktobrianks/" }
      ]
    }
  ],

  footer: {
    text: "© 2026 Oktobrian Kristian Saputra"
  }
};
