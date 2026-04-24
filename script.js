/* ═══════════════════════════════════════════════
   Café Zeitlos — script.js
   Version 2.0
═══════════════════════════════════════════════ */

// ─── NAV SCROLL EFFECT ───────────────────────
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('on', window.scrollY > 55);
}, { passive: true });

// ─── MOBILE MENU ─────────────────────────────
const burger   = document.getElementById('nav-burger');
const mobMenu  = document.getElementById('mob-menu');
const mobClose = document.getElementById('mob-close');
burger.addEventListener('click',   () => mobMenu.classList.add('open'));
mobClose.addEventListener('click', () => mobMenu.classList.remove('open'));
mobMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobMenu.classList.remove('open'))
);

// ─── ÖFFNUNGSZEITEN ──────────────────────────
// Korrekte Zeiten laut @cafezeitlos_fb Instagram
const HOURS = {
  0: { open: true,  time: '09:30 – 15:00 Uhr', label: 'Sonntag'     },
  1: { open: false, time: 'Geschlossen',        label: 'Montag'      },
  2: { open: true,  time: '09:00 – 17:00 Uhr', label: 'Dienstag'    },
  3: { open: true,  time: '09:00 – 17:00 Uhr', label: 'Mittwoch'    },
  4: { open: true,  time: '09:00 – 17:00 Uhr', label: 'Donnerstag'  },
  5: { open: true,  time: '09:00 – 17:00 Uhr', label: 'Freitag'     },
  6: { open: true,  time: '09:30 – 15:00 Uhr', label: 'Samstag'     },
};

const ROW_IDS = {
  0: 'hr-so', 1: 'hr-mo', 2: 'hr-di',
  3: 'hr-mi', 4: 'hr-do', 5: 'hr-fr', 6: 'hr-sa',
};

const dow  = new Date().getDay();
const info = HOURS[dow];

// Footer / Kontakt: "Heute geöffnet"
const todayEl = document.getElementById('today-hours');
if (todayEl) {
  if (info.open) {
    todayEl.innerHTML =
      '<span style="color:var(--caramel);font-weight:600">Heute geöffnet</span> ' +
      info.time + ' (' + info.label + ')';
  } else {
    todayEl.innerHTML =
      '<span style="color:#c0392b;font-weight:600">Heute geschlossen</span> (' + info.label + ')';
  }
}

// Banner oben auf der Seite (klein unter Nav)
const statusBanner = document.getElementById('open-status-banner');
if (statusBanner) {
  if (info.open) {
    statusBanner.textContent = '● Heute geöffnet · ' + info.time;
    statusBanner.style.color = 'var(--gold)';
  } else {
    statusBanner.textContent = '● Heute geschlossen';
    statusBanner.style.color = 'rgba(255,255,255,.45)';
  }
}

// Öffnungszeiten-Tabelle: heute hervorheben
const todayRow = document.getElementById(ROW_IDS[dow]);
if (todayRow) todayRow.classList.add('today');

// ─── KONTAKTFORMULAR MIT E-MAIL ───────────────
// ╔══════════════════════════════════════════╗
// ║  E-MAIL-ADRESSE DES BETREIBERS HIER      ║
// ║  Einfach die Adresse unten ändern:       ║
// ╚══════════════════════════════════════════╝
const BETREIBER_EMAIL = 'janis.rohde@yahoo.com'; // ← HIER E-Mail eintragen

document.getElementById('form-submit').addEventListener('click', function () {
  const name    = document.getElementById('form-name').value.trim();
  const last    = document.getElementById('form-lastname').value.trim();
  const email   = document.getElementById('form-email').value.trim();
  const phone   = document.getElementById('form-phone').value.trim();
  const message = document.getElementById('form-message').value.trim();

  // Validation
  if (!name) { highlight('form-name',    'Bitte Vorname eingeben');  return; }
  if (!email || !email.includes('@')) {
    highlight('form-email', 'Bitte gültige E-Mail eingeben'); return;
  }
  if (!message) { highlight('form-message', 'Bitte Nachricht eingeben'); return; }

  // Build mailto link — öffnet das E-Mail-Programm des Nutzers
  const subject = encodeURIComponent('Anfrage von ' + name + (last ? ' ' + last : '') + ' – Café Zeitlos');
  const body    = encodeURIComponent(
    'Neue Kontaktanfrage über die Website:\n\n' +
    'Name:    ' + name + (last ? ' ' + last : '') + '\n' +
    'E-Mail:  ' + email + '\n' +
    (phone ? 'Telefon: ' + phone + '\n' : '') +
    '\nNachricht:\n' + message + '\n\n' +
    '─────────────────────────────\n' +
    'Gesendet über cafezeitlos.de'
  );

  const mailtoLink = 'mailto:' + BETREIBER_EMAIL +
                     '?subject=' + subject +
                     '&body=' + body;

  // Open email client
  window.location.href = mailtoLink;

  // Show success message
  this.disabled    = true;
  this.textContent = 'Nachricht wird gesendet …';

  setTimeout(() => {
    document.getElementById('form-success').style.display = 'block';
    this.style.display = 'none';
    // Reset form
    ['form-name','form-lastname','form-email','form-phone','form-message']
      .forEach(id => { document.getElementById(id).value = ''; });
  }, 1200);
});

function highlight(id, msg) {
  const el = document.getElementById(id);
  el.style.borderColor = '#c0392b';
  el.focus();
  el.placeholder = msg;
  setTimeout(() => {
    el.style.borderColor = '';
    el.placeholder = '';
  }, 3000);
}

// ─── SCROLL REVEAL ───────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
