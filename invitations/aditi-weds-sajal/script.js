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
     RSVP FORM INTERACTIVITY
  =========================== */
  const phoneInput = document.getElementById("rsvp-phone");
  const phoneCounter = document.getElementById("rsvp-phone-count");
  const noteInput = document.getElementById("rsvp-note");
  const noteCounter = document.getElementById("rsvp-note-count");
  const choiceBtns = document.querySelectorAll(".bc-choice-btn");
  const rsvpForm = document.getElementById("bc-rsvp-form");
  const rsvpStatus = document.getElementById("rsvp-status");
  let attendanceChoice = "Yes, I will join";

  if (phoneInput && phoneCounter) {
    phoneInput.addEventListener("input", () => {
      const digits = phoneInput.value.replace(/\D/g, "").slice(0, 10);
      phoneInput.value = digits;
      phoneCounter.textContent = `${digits.length}/10`;
    });
  }

  if (noteInput && noteCounter) {
    noteInput.addEventListener("input", () => {
      const len = noteInput.value.slice(0, 600).length;
      if (noteInput.value.length > 600) {
        noteInput.value = noteInput.value.slice(0, 600);
      }
      noteCounter.textContent = `${len}/600`;
    });
  }

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      choiceBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      attendanceChoice = btn.getAttribute("data-choice") || "Yes, I will join";
    });
  });

  if (rsvpForm && rsvpStatus) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("rsvp-name")?.value || "").trim();
      const phoneVal = (phoneInput?.value || "").trim();

      if (!nameVal) {
        rsvpStatus.classList.add("is-error");
        rsvpStatus.textContent = "Please enter your full name.";
        return;
      }
      if (phoneVal.length < 10) {
        rsvpStatus.classList.add("is-error");
        rsvpStatus.textContent = "Please enter a valid 10-digit phone number.";
        return;
      }

      rsvpStatus.classList.remove("is-error");
      rsvpStatus.textContent =
        attendanceChoice === "Yes, I will join"
          ? `Thank you, ${nameVal}! We can't wait to celebrate with you in Mandarmani.`
          : `Thank you for letting us know, ${nameVal}. You will be missed!`;
    });
  }
})();
