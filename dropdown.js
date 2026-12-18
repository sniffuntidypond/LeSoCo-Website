// Apple-Style Mega-Menu Dropdown Interaction
(function () {
  function initDropdown() {
    const header = document.querySelector('header.apple-nav');
    const btn = document.getElementById('featuresNavBtn');
    const menu = document.getElementById('appleFeaturesDropdown');
    const backdrop = document.getElementById('appleDropdownBackdrop');
    if (!header || !btn || !menu) return;

    let closeTimer = null;

    function openDropdown() {
      clearTimeout(closeTimer);
      document.body.classList.add('dropdown-open');
      header.classList.add('dropdown-open');
      btn.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown() {
      clearTimeout(closeTimer);
      document.body.classList.remove('dropdown-open');
      header.classList.remove('dropdown-open');
      btn.setAttribute('aria-expanded', 'false');
    }

    function scheduleClose() {
      closeTimer = setTimeout(closeDropdown, 180);
    }

    // Hover triggers (Apple-style smooth hover)
    btn.addEventListener('mouseenter', openDropdown);
    btn.addEventListener('mouseleave', scheduleClose);

    menu.addEventListener('mouseenter', openDropdown);
    menu.addEventListener('mouseleave', scheduleClose);

    // Click / Touch toggle
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (header.classList.contains('dropdown-open')) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    // Clicking any link in menu closes dropdown
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeDropdown();
      });
    });

    // Clicking backdrop closes menu
    if (backdrop) {
      backdrop.addEventListener('click', closeDropdown);
    }

    // Clicking outside header closes menu
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) {
        closeDropdown();
      }
    });

    // Escape key closes menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('dropdown-open')) {
        closeDropdown();
        btn.focus();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDropdown);
  } else {
    initDropdown();
  }
})();

// Seasonal Winter Snowfall Effect
(function () {
  function initSeasonalSnow() {
    if (!document.body) return;

    const STORAGE_KEY = 'lesoco-seasonal-snow';
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedPref = localStorage.getItem(STORAGE_KEY);
    let enabled = savedPref !== null ? savedPref === 'on' : !prefersReduced;

    const canvas = document.createElement('canvas');
    canvas.id = 'seasonal-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    if (!enabled) canvas.classList.add('is-hidden');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'seasonal-toggle-btn' + (enabled ? '' : ' is-off');
    toggleBtn.setAttribute('aria-pressed', String(enabled));
    toggleBtn.setAttribute('aria-label', 'Toggle seasonal snowfall');
    toggleBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="12" y1="2" x2="12" y2="22"></line>' +
      '<line x1="2" y1="12" x2="22" y2="12"></line>' +
      '<line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>' +
      '<line x1="19.07" y1="4.93" x2="4.93" y2="19.07"></line>' +
      '</svg>' +
      '<span>Snow</span>';
    document.body.appendChild(toggleBtn);

    let width = 0;
    let height = 0;
    let rafId = null;
    const FLAKE_COUNT = 45;
    const flakes = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createFlake(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: Math.random() * 2.2 + 0.9,
        speedY: Math.random() * 0.65 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.45 + 0.2,
        phase: Math.random() * Math.PI * 2
      };
    }

    function initFlakes() {
      flakes.length = 0;
      for (let i = 0; i < FLAKE_COUNT; i++) {
        flakes.push(createFlake(true));
      }
    }

    function tick() {
      if (!enabled || document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.015;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.phase) * 0.25;

        if (f.y > height + 10) {
          flakes[i] = createFlake(false);
        } else if (f.x > width + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(224, 242, 254, ' + f.opacity.toFixed(2) + ')';
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId && enabled && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    toggleBtn.addEventListener('click', function () {
      enabled = !enabled;
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
      toggleBtn.setAttribute('aria-pressed', String(enabled));
      toggleBtn.classList.toggle('is-off', !enabled);
      canvas.classList.toggle('is-hidden', !enabled);
      if (enabled) {
        start();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && enabled) {
        start();
      }
    });

    resize();
    initFlakes();
    start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSeasonalSnow);
  } else {
    initSeasonalSnow();
  }
})();
