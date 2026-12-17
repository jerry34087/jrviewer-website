// Zählt Aufrufe und Klicks auf den Download bei GoatCounter.
// Setzt keine Cookies und speichert nichts auf dem Gerät. Schnittstelle: https://www.goatcounter.com/help/pixel
(function () {
  'use strict';

  var ziel = 'https://jrviewer.goatcounter.com/count';

  // Nur auf der echten Website zählen, nicht bei Tests und nicht, wenn jemand im Browser Nein zum Zählen sagt.
  if (location.hostname !== 'jerry34087.github.io') return;
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  function zaehle(daten) {
    daten.rnd = Math.random().toString(36).slice(2, 7);
    // credentials: 'omit' heißt: Cookies werden weder mitgeschickt noch angenommen.
    fetch(ziel + '?' + new URLSearchParams(daten), {
      method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true
    }).catch(function () {});
  }

  function seite() {
    var pfad = location.pathname.replace('/jrviewer-website', '').replace(/index\.html$/, '') || '/';
    var daten = { p: pfad, t: document.title };
    if (document.referrer && new URL(document.referrer).hostname !== location.hostname) daten.r = document.referrer;
    zaehle(daten);
  }

  // Im Hintergrund geöffnete Seiten erst zählen, wenn sie jemand ansieht.
  if (document.visibilityState === 'visible') seite();
  else document.addEventListener('visibilitychange', function sichtbar() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', sichtbar);
    seite();
  });

  document.querySelectorAll('[data-zaehlen]').forEach(function (knopf) {
    knopf.addEventListener('click', function () {
      zaehle({ p: knopf.dataset.zaehlen, t: 'Klick auf ' + knopf.textContent.trim(), e: 'true' });
    });
  });
})();
