// ==========================================
// Shivalik Hydro V4 — Interactions
// ==========================================
document.addEventListener('DOMContentLoaded', function () {

  // Splash (logo only — quick)
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(function () {
      splash.classList.add('loaded');
      setTimeout(function () { splash.style.display = 'none'; revealElements(); }, 300);
    }, 500);
  }

  // Mobile menu
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu-mobile');
  const closeBtn = document.querySelector('.mobile-menu-close');

  function openMenu() {
    if (!menu) return;
    menu.classList.add('open');
    document.body.classList.add('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (toggle) toggle.textContent = '✕';
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (toggle) toggle.textContent = '☰';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.contains('open') ? closeMenu() : openMenu();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (menu) {
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    menu.addEventListener('click', function (e) {
      if (e.target === menu) closeMenu();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Active nav link
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-menu-mobile a').forEach(function (link) {
    if (link.getAttribute('href') === current) link.classList.add('active');
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  function revealElements() {
    const h = window.innerHeight;
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top < h * 0.9) el.classList.add('revealed');
    });
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(function (el) { observer.observe(el); });
  window.addEventListener('scroll', revealElements);

  // Contact form demo
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#00A85A';
        setTimeout(function () {
          form.reset();
          btn.textContent = original;
          btn.disabled = false;
          btn.style.background = '';
        }, 1500);
      }, 1100);
    });
  }

});
