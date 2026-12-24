document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const burger = document.getElementById('vo-burger');
  const drawer = document.getElementById('vo-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.toggle('open'));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('open')));
  }

  // Hotel booking bar -> WhatsApp instant quote
  const suiteEl = document.getElementById('vo-suite');
  const stayEl = document.getElementById('vo-stay');
  const dateEl = document.getElementById('vo-date');
  const guestsEl = document.getElementById('vo-guests');
  const waBtn = document.getElementById('vo-wa-submit');

  if (dateEl) {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    dateEl.min = iso;
    dateEl.value = iso;
  }

  function syncQuote() {
    if (!waBtn) return;
    const dateTxt = dateEl && dateEl.value ? ` Giriş: ${dateEl.value.split('-').reverse().join('.')}.` : '';
    const msg = `Merhaba, vanotel.online üzerinden yazıyorum. ${stayEl.value} için ${suiteEl.value} (${guestsEl.value}) müsaitlik ve otel/suit fiyatını öğrenebilir miyim?${dateTxt}`;
    waBtn.href = `https://wa.me/905523992065?text=${encodeURIComponent(msg)}`;
  }
  [suiteEl, stayEl, dateEl, guestsEl].forEach((el) => el && el.addEventListener('change', syncQuote));
  syncQuote();

  // Lightbox
  const lb = document.getElementById('vo-lb');
  const lbImg = document.getElementById('vo-lb-img');
  const lbCap = document.getElementById('vo-lb-cap');
  const lbClose = document.getElementById('vo-lb-close');
  document.querySelectorAll('.vo-photo').forEach((btn) => {
    btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.src;
      lbImg.alt = btn.dataset.cap;
      lbCap.textContent = btn.dataset.cap;
      lb.classList.add('open');
    });
  });
  const closeLb = () => lb && lb.classList.remove('open');
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
});
