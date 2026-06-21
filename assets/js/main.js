/* =============== Metronet Main JS =============== */
(function () {
  'use strict';

  // =============== Navbar scroll state ===============
  const nav = document.getElementById('mainNav');
  function onScroll() {
    if (window.scrollY > 16) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // =============== Active nav link on scroll ===============
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.mn-nav-link');
  function setActiveLink() {
    const scrollY = window.scrollY + 120;
    let currentId = 'hero';
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) link.classList.add('active');
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });

  // =============== Close mobile nav on link click ===============
  document.querySelectorAll('.navbar-collapse .nav-link, .navbar-collapse .btn').forEach(l => {
    l.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show')) {
        new bootstrap.Collapse(collapse, { toggle: false }).hide();
      }
    });
  });

  // =============== Speed gauge counter ===============
  const numEl = document.querySelector('.speed-gauge-text .num');
  if (numEl) {
    const target = parseInt(numEl.dataset.target || '40', 10);
    let current = 0;
    const duration = 2000;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      current = Math.floor(eased * target);
      numEl.textContent = current;
      if (t < 1) requestAnimationFrame(tick);
      else numEl.textContent = target;
    }
    // Start when visible
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(numEl);
  }

  // =============== Reveal on scroll ===============
  const revealEls = document.querySelectorAll('.reveal');

  // Safety fallback: if any element is still hidden after 1.5s, force-show it.
  // (Headless/sandboxed browsers sometimes never fire IntersectionObserver.)
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
  }, 1500);

  if ('IntersectionObserver' in window) {
    try {
      const revealObs = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 60);
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });
      revealEls.forEach(el => revealObs.observe(el));
    } catch (e) {
      revealEls.forEach(el => el.classList.add('visible'));
    }
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }
})();
