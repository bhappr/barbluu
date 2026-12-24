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
