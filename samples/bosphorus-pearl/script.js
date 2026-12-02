/* InvCraft Media — Bosphorus Pearl Interactive Script */
(function () {
  const WEDDING_DATE_ISO = '2026-11-20T17:30:00+05:30';
  const WHATSAPP_NUMBER = '918209415303';

  const gate = document.getElementById('envelopeGate');
  const openBtn = document.getElementById('openInviteBtn');

  // Lock body scroll until envelope is tapped
  document.body.classList.add('locked');

  function openInvitation() {
    if (!gate || gate.classList.contains('opened')) return;
    gate.classList.add('opening');
    setTimeout(() => {
      gate.classList.add('opened');
      document.body.classList.remove('locked');
    }, 320);
  }

  openBtn?.addEventListener('click', openInvitation);

  // Live Countdown
  const elDays = document.getElementById('cdDays');
  const elHours = document.getElementById('cdHours');
  const elMins = document.getElementById('cdMins');
  const elSecs = document.getElementById('cdSecs');

  function updateCountdown() {
    const target = new Date(WEDDING_DATE_ISO).getTime();
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    if (elDays) elDays.textContent = String(d).padStart(2, '0');
    if (elHours) elHours.textContent = String(h).padStart(2, '0');
    if (elMins) elMins.textContent = String(m).padStart(2, '0');
    if (elSecs) elSecs.textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Add to Calendar (.ics download)
  const EVENTS = [
    {
      title: 'Aarav & Meera — Welcome Cocktail on the Bosphorus',
      start: '20261119T130000Z',
      end: '20261119T170000Z',
      location: 'Pearl Waterfront Terrace, Bosphorus'
    },
    {
      title: 'Aarav & Meera — Sunset Wedding Ceremony',
      start: '20261120T120000Z',
      end: '20261120T143000Z',
      location: 'The Marble Palace Garden, Bosphorus'
    },
    {
      title: 'Aarav & Meera — Grand Pearl Reception',
      start: '20261120T150000Z',
      end: '20261120T200000Z',
      location: 'Grand Ballroom, Bosphorus Palace'
    }
  ];

  document.querySelectorAll('[data-cal-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ev = EVENTS[Number(btn.dataset.calIdx)];
      if (!ev) return;
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//InvCraft Media//Bosphorus Pearl//EN',
        'BEGIN:VEVENT',
        'SUMMARY:' + ev.title,
        'DTSTART:' + ev.start,
        'DTEND:' + ev.end,
        'LOCATION:' + ev.location,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'aarav-meera-wedding.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  });

  // RSVP Attendance Toggle + WhatsApp Submit
  let attendance = 'Joyfully Accepts';
  document.querySelectorAll('.rsvp-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rsvp-choice').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      attendance = btn.dataset.choice;
    });
  });

  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');

  rsvpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const count = document.getElementById('guestCount').value;
    const note = document.getElementById('guestNote').value.trim();
    if (!name) return;

    const msg = `RSVP for Aarav & Meera (Bosphorus Pearl Sample)\n• Name: ${name}\n• Response: ${attendance}\n• Guests: ${count}` + (note ? `\n• Message: ${note}` : '');
    if (rsvpSuccess) {
      rsvpSuccess.innerHTML = `Thank you, <strong>${name}</strong>! Your response (<em>${attendance}</em>) is ready. <br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" style="color:var(--aegean-deep);font-weight:700;text-decoration:underline;display:inline-block;margin-top:6px;">Send RSVP via WhatsApp &rarr;</a>`;
      rsvpSuccess.classList.add('show');
    }
  });

  // Share Button
  document.getElementById('shareInviteBtn')?.addEventListener('click', () => {
    const shareData = {
      title: 'Aarav & Meera — Bosphorus Pearl Wedding Invitation',
      text: 'You are warmly invited to celebrate the wedding of Aarav & Meera — Bosphorus Pearl Sample by InvCraft Media.',
      url: window.location.href
    };
    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Invitation link copied to clipboard!');
      });
    }
  });
})();
