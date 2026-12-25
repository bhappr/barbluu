/* ============================================================
   Portofolio Akbar Nantama — script.js
   Semua data yang mudah diubah ada di bagian atas file ini.
   ============================================================ */

document.documentElement.classList.add("js");

/* ------------------------------------------------------------
   DATA SKILL
   Ganti name, color ("sky" / "grass" / "grape" / "coral" / "sun"),
   dan isi daftar skills. level: 0 sampai 100.
   ------------------------------------------------------------ */
const SKILL_GROUPS = [
  {
    name: "Analisis & Perancangan",
    color: "sky",
    skills: [
      { name: "Analisis sistem & UML", level: 70 },
      { name: "Excel & olah data", level: 70 },
    ],
  },
  {
    name: "Data",
    color: "grass",
    skills: [{ name: "Basis data (MySQL)", level: 60 }],
  },
  {
    name: "Pengembangan",
    color: "grape",
    skills: [
      { name: "Web (HTML, JS)", level: 60 },
      { name: "Python", level: 50 },
      { name: "Pemrograman dasar", level: 50 },
    ],
  },
  {
    name: "AI",
    color: "sun",
    skills: [{ name: "Dasar AI", level: 40 }],
  },
];

/* ------------------------------------------------------------
   DATA PROYEK
   Cara menambah atau mengganti proyek:
   1. Salin satu blok { ... } di bawah.
   2. Ganti title, desc, tags, demo, dan code.
   3. Isi demo/code dengan link asli, atau "" jika belum ada.
   4. Simpan file, lalu refresh browser.
   ------------------------------------------------------------ */
const PROJECTS = [
  {
    title: "Sistem Kasir Sederhana",
    desc: "Aplikasi kasir untuk warung kecil. Bisa mencatat barang, menghitung total belanja, dan menyimpan transaksi ke database.",
    tags: ["PHP", "MySQL"],
    demo: "",
    code: "",
  },
  {
    title: "Website Data Mahasiswa",
    desc: "Website untuk mengelola data mahasiswa. Bisa menambah, mencari, dan mengubah data dengan mudah.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "",
    code: "",
  },
  {
    title: "Website Profil Organisasi",
    desc: "Landing page sederhana untuk organisasi kampus. Berisi profil, jadwal kegiatan, dan formulir pendaftar anggota.",
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "",
    code: "",
  },
];

/* ------------------------------------------------------------
   DATA SERTIFIKASI
   Cara menambah sertifikasi:
   1. Salin satu blok { ... } di bawah.
   2. Ganti title, issuer, date, link, status, dan image.
   3. Isi link dengan link sertifikat, atau "" jika belum ada.
   4. Isi image dengan nama file foto sertifikat, contoh:
      "assets/sertifikat-1.png" (taruh file fotonya di folder assets).
      Kosongkan image jika fotonya belum ada; akan tampil kotak kosong.
   5. Simpan file, lalu refresh browser.
   status: "Segera" / "Selesai" / "" (kosong = tanpa label)
   ------------------------------------------------------------ */
const CERTIFICATIONS = [
  {
    title: "DevFest Bogor 2026",
    issuer: "GDG Bogor",
    date: "28 November 2026",
    link: "",
    status: "Selesai",
    image: "assets/sertifikat-devfest-bogor-2026.jpg",
  },
  {
    title: "Sertifikasi ProjectAAL",
    issuer: "ProjectAAL",
    date: "",
    link: "",
    status: "Segera",
    image: "",
  },
];

/* ------------------------------------------------------------
   DATA KONTAK
   Di layar hanya tampil nama luarnya (label). Alamat email dan
   link asli disembunyikan di href.
   Ganti href dengan link aslimu. color: coral / sky / grass / sun.
   ------------------------------------------------------------ */
const CONTACTS = [
  { label: "Email", color: "coral", href: "mailto:barrrraq5@gmail.com" },
  { label: "GitHub", color: "sky", href: "https://github.com/" },
  { label: "LinkedIn", color: "grass", href: "https://www.linkedin.com/" },
  { label: "Instagram", color: "sun", href: "https://www.instagram.com/" },
];

/* Warna strip atas kartu proyek, dipakai bergiliran */
const CARD_COLORS = ["sky", "grass", "grape", "coral", "sun"];

/* ------------------------------------------------------------
   Animasi muncul saat halaman digulir
   ------------------------------------------------------------ */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver = null;

if (!reduceMotion && "IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
}

function observeReveal(items) {
  items.forEach((item) => {
    if (revealObserver) {
      revealObserver.observe(item);
    } else {
      item.classList.add("is-in");
    }
  });
}

/* ------------------------------------------------------------
   Render skill
   ------------------------------------------------------------ */
const skillGrid = document.getElementById("skillGrid");

SKILL_GROUPS.forEach((group, index) => {
  const card = document.createElement("div");
  card.className = "reveal";
  card.style.transitionDelay = `${index * 100}ms`;

  const items = group.skills
    .map(
      (skill) => `
      <li>
        <div class="skill-row">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-val">${skill.level}%</span>
        </div>
        <div class="bar" role="progressbar" aria-label="${skill.name}" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
          <span class="bar-fill ${group.color}" style="width: ${skill.level}%"></span>
        </div>
      </li>`
    )
    .join("");

  card.innerHTML = `
    <div class="skill-card">
      <h3><span class="skill-sq ${group.color}" aria-hidden="true"></span>${group.name}</h3>
      <ul class="skill-list">${items}</ul>
    </div>
  `;

  skillGrid.appendChild(card);
});

/* ------------------------------------------------------------
   Render proyek + filter teknologi
   ------------------------------------------------------------ */
const projectGrid = document.getElementById("projects");
const filterBar = document.getElementById("projectFilters");

function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = "card reveal";

  const number = String(index + 1).padStart(2, "0");
  const color = CARD_COLORS[index % CARD_COLORS.length];
  const tags = (project.tags || []).map((tag) => `<li>${tag}</li>`).join("");

  const links = [];
  if (project.demo) {
    links.push(
      `<a class="link-btn" href="${project.demo}" target="_blank" rel="noopener">Lihat demo &rarr;</a>`
    );
  }
  if (project.code) {
    links.push(
      `<a class="link-btn ghost" href="${project.code}" target="_blank" rel="noopener">Lihat kode &rarr;</a>`
    );
  }
  const linksHtml = links.length
    ? links.join("")
    : `<span class="no-link">Belum ada link</span>`;

  card.innerHTML = `
    <div class="card-bar ${color}" aria-hidden="true"></div>
    <div class="card-body">
      <span class="card-num">#${number}</span>
      <h3>${project.title}</h3>
      <p class="desc">${project.desc}</p>
      <ul class="tags">${tags}</ul>
      <div class="card-foot">${linksHtml}</div>
    </div>
  `;

  return card;
}

function renderProjects(tag) {
  projectGrid.innerHTML = "";
  const list = tag === "Semua"
    ? PROJECTS
    : PROJECTS.filter((project) => (project.tags || []).includes(tag));

  if (!list.length) {
    projectGrid.innerHTML =
      '<p class="empty-note">Belum ada proyek dengan teknologi ini.</p>';
    return;
  }

  list.forEach((project, index) => {
    projectGrid.appendChild(createProjectCard(project, index));
  });

  observeReveal(projectGrid.querySelectorAll(".reveal"));
}

/* Daftar filter: Semua + semua tag unik dari PROJECTS */
const allTags = ["Semua"];
PROJECTS.forEach((project) => {
  (project.tags || []).forEach((tag) => {
    if (!allTags.includes(tag)) allTags.push(tag);
  });
});

allTags.forEach((tag, index) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = tag;
  chip.setAttribute("aria-pressed", String(index === 0));

  chip.addEventListener("click", () => {
    filterBar.querySelectorAll(".chip").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn === chip));
    });
    renderProjects(tag);
  });

  filterBar.appendChild(chip);
});

renderProjects("Semua");

/* ------------------------------------------------------------
   Render sertifikasi
   ------------------------------------------------------------ */
const certGrid = document.getElementById("certifications");

function createCertCard(cert, index) {
  const card = document.createElement("article");
  card.className = "card reveal";

  const number = String(index + 1).padStart(2, "0");
  const badgeClass = cert.status === "Selesai" ? "status done" : "status";
  const badge = cert.status
    ? `<span class="${badgeClass}">${cert.status}</span>`
    : "";

  const meta = [cert.issuer, cert.date].filter(Boolean).join(" · ");
  const metaHtml = meta ? `<p class="cert-meta">${meta}</p>` : "";

  const linkHtml = cert.link
    ? `<a class="link-btn" href="${cert.link}" target="_blank" rel="noopener">Lihat sertifikat &rarr;</a>`
    : `<span class="no-link">Belum ada link</span>`;

  const photoHtml = cert.image
    ? `<div class="cert-photo">
        <img src="${cert.image}" alt="Foto sertifikat ${cert.title}" loading="lazy" />
      </div>`
    : `<div class="cert-photo cert-photo-empty" aria-hidden="true">
        <svg viewBox="0 0 12 10" shape-rendering="crispEdges">
          <rect x="0" y="0" width="12" height="1" fill="#f6b73c"/>
          <rect x="0" y="9" width="12" height="1" fill="#f6b73c"/>
          <rect x="0" y="0" width="1" height="10" fill="#f6b73c"/>
          <rect x="11" y="0" width="1" height="10" fill="#f6b73c"/>
          <rect x="2" y="2" width="8" height="6" fill="#243b7d"/>
          <rect x="3" y="5" width="2" height="2" fill="#ffd56b"/>
          <rect x="4" y="4" width="1" height="1" fill="#ffd56b"/>
          <rect x="7" y="3" width="2" height="1" fill="#5fc9f8"/>
          <rect x="6" y="4" width="1" height="1" fill="#5fc9f8"/>
          <rect x="9" y="4" width="1" height="1" fill="#5fc9f8"/>
        </svg>
        Foto sertifikat
      </div>`;

  card.innerHTML = `
    <div class="card-bar coral" aria-hidden="true"></div>
    ${photoHtml}
    <div class="card-body">
      <div class="card-top">
        <span class="card-num">#${number}</span>
        ${badge}
      </div>
      <h3>${cert.title}</h3>
      ${metaHtml}
      <div class="card-foot">${linkHtml}</div>
    </div>
  `;

  return card;
}

if (CERTIFICATIONS.length) {
  CERTIFICATIONS.forEach((cert, index) => {
    certGrid.appendChild(createCertCard(cert, index));
  });
} else {
  certGrid.innerHTML =
    '<p class="empty-note">Belum ada sertifikasi. Sertifikat yang saya dapat akan tampil di sini.</p>';
}

/* ------------------------------------------------------------
   Render kontak
   Hanya nama platform yang tampil di layar.
   ------------------------------------------------------------ */
const contactList = document.getElementById("contactLinks");

CONTACTS.forEach((contact, index) => {
  const item = document.createElement("li");
  item.className = "reveal";
  item.style.transitionDelay = `${index * 100}ms`;

  const isMail = contact.href.startsWith("mailto:");
  const external = isMail ? "" : ' target="_blank" rel="noopener"';

  item.innerHTML = `
    <a class="contact-card" href="${contact.href}"${external}>
      <span class="contact-name ${contact.color}">${contact.label}</span>
      <span class="contact-open">Buka &rarr;</span>
    </a>
  `;

  contactList.appendChild(item);
});

/* ------------------------------------------------------------
   Navigasi: latar saat digulir + menu layar kecil
   ------------------------------------------------------------ */
const siteHead = document.getElementById("siteHead");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function updateHead() {
  siteHead.classList.toggle("scrolled", window.scrollY > 8);
}

updateHead();
window.addEventListener("scroll", updateHead, { passive: true });

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

observeReveal(document.querySelectorAll(".reveal"));

/* ------------------------------------------------------------
   Tahun di footer
   ------------------------------------------------------------ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ------------------------------------------------------------
   Sorot menu sesuai bagian yang sedang dilihat
   ------------------------------------------------------------ */
const spyLinks = Array.from(menu.querySelectorAll('a[href^="#"]')).filter(
  (link) => !link.classList.contains("nav-cta")
);
const spySections = spyLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateSpy() {
  const pos = window.scrollY + 120;
  let current = "";
  spySections.forEach((section) => {
    if (section.offsetTop <= pos) current = section.id;
  });
  spyLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

updateSpy();
window.addEventListener("scroll", updateSpy, { passive: true });
window.addEventListener("resize", updateSpy);
