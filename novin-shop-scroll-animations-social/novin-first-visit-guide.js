/* First-visit guide: acceptance is stored per browser and terms version. */
(() => {
  'use strict';
  const TERMS_VERSION = '2026-11-27-v2';
  const STORAGE_KEY = 'novin_shop_welcome_accepted';
  const gate = document.getElementById('novinWelcomeGate');
  if (!gate) return;
  const steps = [...gate.querySelectorAll('[data-welcome-step]')];
  const prev = document.getElementById('novinWelcomePrev');
  const next = document.getElementById('novinWelcomeNext');
  const accept = document.getElementById('novinWelcomeAccept');
  const check = document.getElementById('novinWelcomeTermsCheck');
  const count = document.getElementById('novinWelcomeCount');
  const progress = document.getElementById('novinWelcomeProgress');
  const content = document.getElementById('novinWelcomeContent');
  let current = 0;
  const accepted = () => { try { const x = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); return !!x && x.accepted === true && x.version === TERMS_VERSION; } catch (_) { return false; } };
  function render() {
    steps.forEach((s, i) => { s.classList.toggle('is-active', i === current); s.setAttribute('aria-hidden', i === current ? 'false' : 'true'); });
    const last = current === steps.length - 1;
    prev.disabled = current === 0; next.hidden = last; accept.hidden = !last; accept.disabled = !check.checked;
    count.textContent = `مرحله ${current + 1} از ${steps.length}`;
    progress.style.width = `${((current + 1) / steps.length) * 100}%`;
    content.scrollTop = 0;
  }
  function openGuide() {
    current = 0; check.checked = false; render(); gate.classList.add('is-open'); gate.setAttribute('aria-hidden', 'false'); document.body.classList.add('novin-welcome-locked');
    window.setTimeout(() => content.focus(), 40);
  }
  function acceptAndClose() {
    if (!check.checked) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted: true, version: TERMS_VERSION, acceptedAt: new Date().toISOString() })); }
    catch (_) { window.alert('ذخیره‌سازی مرورگر غیرفعال است. برای ثبت پذیرش قوانین، ذخیره‌سازی سایت را فعال کنید.'); return; }
    gate.classList.remove('is-open'); gate.setAttribute('aria-hidden', 'true'); document.body.classList.remove('novin-welcome-locked');
  }
  prev.addEventListener('click', () => { if (current > 0) { current--; render(); } });
  next.addEventListener('click', () => { if (current < steps.length - 1) { current++; render(); } });
  check.addEventListener('change', () => { accept.disabled = !check.checked; });
  accept.addEventListener('click', acceptAndClose);
  document.getElementById('novinWelcomeReopen')?.addEventListener('click', openGuide);
  gate.addEventListener('click', e => { if (e.target === gate) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    if (!gate.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); }
    if (e.key === 'ArrowLeft' && current < steps.length - 1) { current++; render(); }
    if (e.key === 'ArrowRight' && current > 0) { current--; render(); }
  }, true);
  if (!accepted()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openGuide, { once: true });
    else openGuide();
  }
})();
