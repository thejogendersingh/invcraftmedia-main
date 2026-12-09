(function () {
  "use strict";

  const gate = document.getElementById("bc-gate");
  const openBtn = document.getElementById("bc-open-btn");
  const musicBtn = document.getElementById("bc-music-btn");
  const bgAudio = document.getElementById("bc-bg-audio");

  let isPlaying = false;

  function syncMusicState(playing) {
    isPlaying = playing;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    musicBtn.setAttribute(
      "aria-label",
      playing ? "Pause wedding music" : "Play wedding music"
    );
  }

  function tryPlayMusic() {
    if (!bgAudio) return;
    bgAudio.volume = 0.55;
    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => syncMusicState(true))
        .catch(() => syncMusicState(false));
    } else {
      syncMusicState(true);
    }
  }

  if (openBtn && gate) {
    openBtn.addEventListener("click", () => {
      gate.classList.add("is-open");
      document.body.classList.remove("gate-locked");
      gate.setAttribute("aria-hidden", "true");
      tryPlayMusic();
    });
  }

  if (musicBtn && bgAudio) {
    musicBtn.addEventListener("click", () => {
      if (isPlaying) {
        bgAudio.pause();
        syncMusicState(false);
      } else {
        tryPlayMusic();
      }
    });
  }

  /* ===========================
     COUNTDOWN TO GRAND RECEPTION
     31 January 2027, 7:00 PM IST
  =========================== */
  const targetTime = new Date("2027-01-31T19:00:00+05:30").getTime();
  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    if (!elDays) return;
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      elDays.textContent = "00";
      elHours.textContent = "00";
      elMinutes.textContent = "00";
      elSeconds.textContent = "00";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    elDays.textContent = pad2(days);
    elHours.textContent = pad2(hours);
    elMinutes.textContent = pad2(minutes);
    elSeconds.textContent = pad2(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ===========================
     SCROLL REVEAL
  =========================== */
  const revealItems = document.querySelectorAll(".bc-reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ===========================
     ADD TO CALENDAR (.ICS)
  =========================== */
  function escapeIcs(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  document.querySelectorAll("[data-cal-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-cal-title") || "Wedding Celebration";
      const start = btn.getAttribute("data-cal-start") || "20270130T100000";
      const end = btn.getAttribute("data-cal-end") || "20270130T130000";
      const location =
        btn.getAttribute("data-cal-location") ||
        "Prime Beach Resort, Mandarmani";
      const desc =
        btn.getAttribute("data-cal-desc") ||
        "Aditi & Sajal Wedding Celebration (#SajKeChaliAditi)";

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//AditiWedsSajal//SeaBreeze//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@sajkechaliaditi`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
        `DTSTART;TZID=Asia/Kolkata:${start}`,
        `DTEND;TZID=Asia/Kolkata:${end}`,
        `SUMMARY:${escapeIcs(title)}`,
        `LOCATION:${escapeIcs(location)}`,
        `DESCRIPTION:${escapeIcs(desc)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  });

  /* ===========================
     HEART SCRATCH TO REVEAL
  =========================== */
  const heartSlots = document.querySelectorAll(".bc-heart-slot");
  heartSlots.forEach((slot) => {
    const canvas = slot.querySelector(".bc-heart-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    function drawHeartFoil() {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w / 2, h * 0.88);
      ctx.bezierCurveTo(w * 0.12, h * 0.62, w * 0.06, h * 0.28, w * 0.28, h * 0.16);
      ctx.bezierCurveTo(w * 0.42, h * 0.08, w * 0.5, h * 0.22, w * 0.5, h * 0.28);
      ctx.bezierCurveTo(w * 0.5, h * 0.22, w * 0.58, h * 0.08, w * 0.72, h * 0.16);
      ctx.bezierCurveTo(w * 0.94, h * 0.28, w * 0.88, h * 0.62, w / 2, h * 0.88);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#ebd6b0");
      grad.addColorStop(0.5, "#caa365");
      grad.addColorStop(1, "#a47d41");
      ctx.fillStyle = grad;
      ctx.fill();

      // Clip to heart shape for glittery sand texture
      ctx.clip();

      // Fine champagne sand grain speckles
      for (let i = 0; i < 420; i++) {
        const sx = Math.random() * w;
        const sy = Math.random() * h;
        const r = Math.random() * 1.4 + 0.4;
        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(255, 250, 238, 0.55)"
            : i % 3 === 1
            ? "rgba(138, 102, 46, 0.35)"
            : "rgba(244, 224, 182, 0.5)";
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shimmering metallic glitter glints
      for (let j = 0; j < 28; j++) {
        const gx = w * 0.14 + Math.random() * (w * 0.72);
        const gy = h * 0.14 + Math.random() * (h * 0.68);
        const gr = Math.random() * 2.2 + 1.2;
        ctx.fillStyle = "rgba(255, 253, 245, 0.9)";
        ctx.beginPath();
        ctx.moveTo(gx, gy - gr * 1.6);
        ctx.lineTo(gx + gr * 0.45, gy - gr * 0.45);
        ctx.lineTo(gx + gr * 1.6, gy);
        ctx.lineTo(gx + gr * 0.45, gy + gr * 0.45);
        ctx.lineTo(gx, gy + gr * 1.6);
        ctx.lineTo(gx - gr * 0.45, gy + gr * 0.45);
        ctx.lineTo(gx - gr * 1.6, gy);
        ctx.lineTo(gx - gr * 0.45, gy - gr * 0.45);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      // Subtle champagne border around heart
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w / 2, h * 0.88);
      ctx.bezierCurveTo(w * 0.12, h * 0.62, w * 0.06, h * 0.28, w * 0.28, h * 0.16);
      ctx.bezierCurveTo(w * 0.42, h * 0.08, w * 0.5, h * 0.22, w * 0.5, h * 0.28);
      ctx.bezierCurveTo(w * 0.5, h * 0.22, w * 0.58, h * 0.08, w * 0.72, h * 0.16);
      ctx.bezierCurveTo(w * 0.94, h * 0.28, w * 0.88, h * 0.62, w / 2, h * 0.88);
      ctx.closePath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255, 253, 249, 0.75)";
      ctx.stroke();
      ctx.restore();
    }

    drawHeartFoil();

    let drawing = false;
    let revealed = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * w,
        y: ((clientY - rect.top) / rect.height) * h,
      };
    }

    function scratchAt(pos) {
      if (revealed) return;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function checkReveal() {
      if (revealed) return;
      const data = ctx.getImageData(0, 0, w, h).data;
      let cleared = 0;
      const total = w * h;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] === 0) cleared++;
      }
      if (cleared / total > 0.68) {
        revealed = true;
        slot.classList.add("is-revealed");
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(getPos(e));
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      scratchAt(getPos(e));
    });
    const finishStroke = () => {
      if (!drawing) return;
      drawing = false;
      checkReveal();
    };
    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
    canvas.addEventListener("click", () => {
      if (!revealed) {
        revealed = true;
        slot.classList.add("is-revealed");
      }
    });
  });
})();
