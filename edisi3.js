/* ============================================================
   Portofolio Akbar Nantama — edisi3.js
   Warna aksen kartu, jam WIB, dan tema waktu otomatis
   ============================================================ */

(function () {
  const accents = ["sky", "grass", "grape", "coral", "sun"];

  document.querySelectorAll(".skill-card").forEach((card) => {
    const sq = card.querySelector(".skill-sq");
    if (!sq) return;
    accents.forEach((c) => {
      if (sq.classList.contains(c)) card.classList.add("accent-" + c);
    });
  });

  document.querySelectorAll(".contact-card").forEach((card) => {
    const name = card.querySelector(".contact-name");
    if (!name) return;
    accents.forEach((c) => {
      if (name.classList.contains(c)) card.classList.add("edge-" + c);
    });
    if (name.textContent.trim().toLowerCase() === "github") {
      card.setAttribute("href", "https://github.com/bhappr");
    }
  });
})();

(function () {
  const clock = document.getElementById("wibClock");
  const timeFmt = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const hourFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    hourCycle: "h23",
  });

  function period(hour) {
    if (hour >= 4 && hour < 11) return "pagi";
    if (hour >= 11 && hour < 15) return "siang";
    if (hour >= 15 && hour < 18) return "sore";
    return "malam";
  }

  function tick() {
    const now = new Date();
    const hour = Number(hourFmt.format(now));
    document.body.dataset.wib = period(hour);
    if (clock) clock.textContent = timeFmt.format(now) + " WIB";
  }

  tick();
  setInterval(tick, 1000);
})();

/* ============================================================
   Penyesuaian dari contoh porto: teks, badge, pengalaman, telepon
   ============================================================ */
(function () {
  function run() {
    // Ganti teks "Tekan start untuk memulai" menjadi "Tekan PORTO untuk masuk"
    document.querySelectorAll(".press-start").forEach((el) => {
      el.textContent = "Tekan PORTO untuk masuk";
    });

    // Badge "Tersedia untuk kolaborasi" di hero
    document.querySelectorAll(".hero-badges").forEach((badges) => {
      if (!badges.textContent.includes("Tersedia untuk kolaborasi")) {
        const p = document.createElement("p");
        p.className = "hero-badge";
        p.innerHTML =
          '<svg class="btn-ico" viewBox="0 0 24 24" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>' +
          "Tersedia untuk kolaborasi";
        badges.appendChild(p);
      }
    });

    // Telepon di daftar kontak (portofolio)
    const contactList = document.getElementById("contactLinks");
    if (contactList && !contactList.querySelector('a[href^="tel:"]')) {
      const li = document.createElement("li");
      li.className = "reveal is-in";
      li.innerHTML =
        '<a class="contact-card" href="tel:+62123456789">' +
        '<span class="contact-name sun">Telepon</span>' +
        '<span class="contact-open">Buka &rarr;</span>' +
        "</a>";
      if (contactList.children.length > 1) {
        contactList.insertBefore(li, contactList.children[1]);
      } else {
        contactList.appendChild(li);
      }
    }

    // Bagian Pengalaman & pendidikan (portofolio), disisipkan sebelum Kontak
    const kontak = document.getElementById("kontak");
    if (kontak && !document.getElementById("pengalaman")) {
      const section = document.createElement("section");
      section.id = "pengalaman";
      section.className = "section section-alt sec-skill";
      section.innerHTML =
        '<div class="wrap">' +
        '  <div class="section-head reveal is-in">' +
        '    <p class="eyebrow">05 / PENGALAMAN</p>' +
        "    <h2>Pengalaman & pendidikan</h2>" +
        '    <p class="section-sub">Riwayat pengalaman kerja dan pendidikan. Isi data di file <code>script.js</code>.</p>' +
        "  </div>" +
        '  <div class="timeline" id="experienceList">' +
        '    <p class="empty-note">Belum ada pengalaman. Tambahkan data di EXPERIENCES pada script.js.</p>' +
        "  </div>" +
        "</div>";
      kontak.parentNode.insertBefore(section, kontak);

      const kontakEyebrow = kontak.querySelector(".eyebrow");
      if (kontakEyebrow) kontakEyebrow.textContent = "06 / KONTAK";

      // Tambah link navigasi Pengalaman sebelum Kontak
      const menu = document.getElementById("menu");
      if (menu && !menu.querySelector('a[href="#pengalaman"]')) {
        const li = document.createElement("li");
        li.innerHTML = '<a class="nav-link" href="#pengalaman">Pengalaman</a>';
        const items = Array.from(menu.querySelectorAll("li"));
        const kontakItem = items.find((item) =>
          item.textContent.trim().toLowerCase().includes("kontak")
        );
        if (kontakItem) menu.insertBefore(li, kontakItem);
        else menu.appendChild(li);
      }
    }

    // Sertifikasi: tampilkan sebagai daftar nama, klik untuk buka detail/foto
    const certGrid = document.getElementById("certifications");
    if (certGrid && certGrid.querySelectorAll(".card").length) {
      const items = Array.from(certGrid.querySelectorAll(".card")).map((card) => ({
        title: (card.querySelector("h3") && card.querySelector("h3").textContent) || "",
        meta: (card.querySelector(".cert-meta") && card.querySelector(".cert-meta").textContent) || "",
        status: card.querySelector(".status") ? card.querySelector(".status").outerHTML : "",
        photo: card.querySelector(".cert-photo") ? card.querySelector(".cert-photo").outerHTML : "",
        foot: card.querySelector(".card-foot") ? card.querySelector(".card-foot").outerHTML : "",
      }));

      certGrid.innerHTML =
        '<ul class="cert-list">' +
        items
          .map(
            (it, i) =>
              '<li class="cert-item">' +
              '<button type="button" class="cert-toggle" data-index="' +
              i +
              '">' +
              '<span class="cert-toggle-title">' +
              it.title +
              "</span>" +
              it.status +
              '<span class="cert-toggle-meta">' +
              it.meta +
              "</span>" +
              "</button>" +
              '<div class="cert-panel" hidden>' +
              it.photo +
              it.foot +
              "</div>" +
              "</li>"
          )
          .join("") +
        "</ul>";

      certGrid.querySelectorAll(".cert-toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".cert-item");
          const panel = item.querySelector(".cert-panel");
          const isOpen = item.classList.toggle("is-open");
          panel.hidden = !isOpen;
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ============================================================
   Tentang: tombol baca selengkapnya membuka panel detail
   ============================================================ */
(function () {
  const dialog = document.getElementById("aboutDialog");
  const openBtn = document.getElementById("aboutMoreBtn");
  const closeBtn = document.getElementById("aboutCloseBtn");
  if (!dialog || !openBtn) return;

  openBtn.addEventListener("click", () => dialog.showModal());
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
