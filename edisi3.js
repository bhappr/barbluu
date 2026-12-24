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
   Hujan tipis berdasarkan cuaca nyata (Open-Meteo, tanpa API key)
   ============================================================ */
(function () {
  const RAIN_CODES = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
  const overlay = document.createElement("div");
  overlay.className = "rain-overlay";
  overlay.setAttribute("aria-hidden", "true");
  function mount() {
    if (!document.body) return;
    if (!overlay.parentNode) document.body.appendChild(overlay);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  function apply(isRain) {
    if (document.body) document.body.classList.toggle("is-rain", !!isRain);
  }

  function check(lat, lon) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current=precipitation,weather_code&timezone=auto";
    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        const c = d && d.current;
        if (!c) return;
        const code = c.weather_code;
        const precip = c.precipitation;
        apply(RAIN_CODES.has(code) || (typeof precip === "number" && precip > 0));
      })
      .catch(function () { apply(false); });
  }

  function start() { check(-6.595, 106.8167); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  setInterval(start, 600000);
})();