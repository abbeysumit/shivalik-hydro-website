// ==========================================
// Shivalik Hydro V2 — Interactions
// ==========================================
document.addEventListener('DOMContentLoaded', function () {

  // Splash (SHPL logo only — quick)
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(function () {
      splash.classList.add('loaded');
      setTimeout(function () {
        splash.style.display = 'none';
        revealElements();
      }, 300);
    }, 500);
  }

  // Mobile nav
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu-mobile');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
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
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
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
