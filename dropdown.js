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
    const savedPref = localStorage.getItem(STORAGE_KEY);
    let enabled = savedPref !== null ? savedPref === 'on' : true;

    const canvas = document.createElement('canvas');
    canvas.id = 'seasonal-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    if (!enabled) canvas.classList.add('is-hidden');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const controls = document.createElement('div');
    controls.className = 'seasonal-controls';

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
    controls.appendChild(toggleBtn);
    document.body.appendChild(controls);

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
        ctx.shadowBlur = f.r > 2 ? 6 : 0;
        ctx.shadowColor = 'rgba(224, 242, 254, 0.45)';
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

    // Cozy Twinkling String Lights under navbar
    const LIGHTS_KEY = 'lesoco-seasonal-lights';
    const savedLights = localStorage.getItem(LIGHTS_KEY);
    let lightsEnabled = savedLights !== null ? savedLights === 'on' : true;

    const lights = document.createElement('div');
    lights.className = 'seasonal-lights' + (lightsEnabled ? '' : ' is-hidden');
    lights.setAttribute('aria-hidden', 'true');
    const bulbColors = ['warm', 'frost', 'amber'];
    const bulbCount = Math.max(18, Math.floor(window.innerWidth / 64));
    for (let i = 0; i < bulbCount; i++) {
      const bulb = document.createElement('span');
      bulb.className = 'seasonal-bulb ' + bulbColors[i % bulbColors.length];
      bulb.style.animationDelay = ((i * 0.37) % 3.2).toFixed(2) + 's';
      lights.appendChild(bulb);
    }
    document.body.appendChild(lights);

    const lightsBtn = document.createElement('button');
    lightsBtn.type = 'button';
    lightsBtn.className = 'seasonal-toggle-btn' + (lightsEnabled ? '' : ' is-off');
    lightsBtn.setAttribute('aria-pressed', String(lightsEnabled));
    lightsBtn.setAttribute('aria-label', 'Toggle holiday string lights');
    lightsBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 18h6"></path>' +
      '<path d="M10 22h4"></path>' +
      '<path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"></path>' +
      '</svg>' +
      '<span>Lights</span>';
    controls.appendChild(lightsBtn);

    lightsBtn.addEventListener('click', function () {
      lightsEnabled = !lightsEnabled;
      localStorage.setItem(LIGHTS_KEY, lightsEnabled ? 'on' : 'off');
      lightsBtn.setAttribute('aria-pressed', String(lightsEnabled));
      lightsBtn.classList.toggle('is-off', !lightsEnabled);
      lights.classList.toggle('is-hidden', !lightsEnabled);
    });

    // Cozy Crackling Fireplace Ambient Sound (Web Audio API, off by default)
    let fireEnabled = false;
    let audioCtx = null;
    let fireGain = null;
    let crackleTimer = null;

    const fireBtn = document.createElement('button');
    fireBtn.type = 'button';
    fireBtn.className = 'seasonal-toggle-btn is-off';
    fireBtn.setAttribute('aria-pressed', 'false');
    fireBtn.setAttribute('aria-label', 'Toggle cozy fireplace sound');
    fireBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2c.5 3.5-2.5 5.5-2.5 8.5a4.5 4.5 0 0 0 9 0c0-2.5-1.5-4.5-2.5-6-.5 1.5-1.5 2-2.5 1.5C13 4.5 13 3 12 2z"></path>' +
      '<path d="M6 14a6 6 0 0 0 12 0"></path>' +
      '</svg>' +
      '<span>Fireplace</span>';
    controls.appendChild(fireBtn);

    function startFireplace() {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) {
        audioCtx = new AudioContext();
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.5;
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 320;

        fireGain = audioCtx.createGain();
        fireGain.gain.value = 0.08;

        noise.connect(filter);
        filter.connect(fireGain);
        fireGain.connect(audioCtx.destination);
        noise.start();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      fireGain.gain.setTargetAtTime(0.08, audioCtx.currentTime, 0.2);

      crackleTimer = setInterval(function () {
        if (!fireEnabled || !audioCtx) return;
        if (Math.random() > 0.55) {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = 800 + Math.random() * 2200;
          g.gain.setValueAtTime(0.015 * Math.random(), audioCtx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
          osc.connect(g);
          g.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.045);
        }
      }, 180);
    }

    function stopFireplace() {
      if (fireGain && audioCtx) {
        fireGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.15);
      }
      if (crackleTimer) {
        clearInterval(crackleTimer);
        crackleTimer = null;
      }
    }

    fireBtn.addEventListener('click', function () {
      fireEnabled = !fireEnabled;
      fireBtn.setAttribute('aria-pressed', String(fireEnabled));
      fireBtn.classList.toggle('is-off', !fireEnabled);
      if (fireEnabled) {
        startFireplace();
      } else {
        stopFireplace();
      }
    });

    // Cozy Click Sparkles
    const sparkleColors = ['#fbbf24', '#bae6fd', '#fde68a', '#e0f2fe'];
    document.addEventListener('click', function (e) {
      for (let i = 0; i < 6; i++) {
        const s = document.createElement('span');
        s.className = 'seasonal-sparkle';
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
        const dist = 18 + Math.random() * 22;
        s.style.left = e.clientX - 3 + 'px';
        s.style.top = e.clientY - 3 + 'px';
        s.style.background = sparkleColors[i % sparkleColors.length];
        s.style.boxShadow = '0 0 6px ' + sparkleColors[i % sparkleColors.length];
        s.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        s.style.setProperty('--dy', Math.sin(angle) * dist - 10 + 'px');
        document.body.appendChild(s);
        setTimeout(function () {
          s.remove();
        }, 860);
      }
    });

    // Cozy Warm Candlelight Cursor Glow
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'seasonal-cursor-glow';
    cursorGlow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursorGlow);

    document.addEventListener('mousemove', function (e) {
      cursorGlow.style.setProperty('--mx', e.clientX + 'px');
      cursorGlow.style.setProperty('--my', e.clientY + 'px');
    });

    // Burn It Down Mode
    const inferno = document.createElement('div');
    inferno.className = 'inferno-overlay';
    inferno.setAttribute('aria-hidden', 'true');
    document.body.appendChild(inferno);

    let burning = false;
    const burnBtn = document.createElement('button');
    burnBtn.type = 'button';
    burnBtn.className = 'seasonal-toggle-btn is-off';
    burnBtn.setAttribute('aria-pressed', 'false');
    burnBtn.setAttribute('aria-label', 'Burn the website down');
    burnBtn.innerHTML = '<span>&#128293; Burn</span>';
    controls.appendChild(burnBtn);

    function spawnAshBurst() {
      const ashColors = ['#f97316', '#ef4444', '#fbbf24', '#52525b', '#27272a'];
      for (let i = 0; i < 48; i++) {
        const a = document.createElement('span');
        a.className = 'seasonal-ash';
        a.style.left = Math.random() * window.innerWidth + 'px';
        a.style.top = (0.2 + Math.random() * 0.75) * window.innerHeight + 'px';
        const c = ashColors[i % ashColors.length];
        a.style.background = c;
        if (i % 2 === 0) a.style.boxShadow = '0 0 8px ' + c;
        a.style.setProperty('--ax', (Math.random() * 140 - 40) + 'px');
        a.style.setProperty('--ay', (-80 - Math.random() * 160) + 'px');
        document.body.appendChild(a);
        setTimeout(function () {
          a.remove();
        }, 2450);
      }
    }

    burnBtn.addEventListener('click', function () {
      burning = !burning;
      document.body.classList.toggle('is-burning', burning);
      burnBtn.setAttribute('aria-pressed', String(burning));
      burnBtn.classList.toggle('is-off', !burning);
      burnBtn.innerHTML = burning ? '<span>&#129519; Extinguish</span>' : '<span>&#128293; Burn</span>';

      const targets = document.querySelectorAll('header.apple-nav, main > section, footer.apple-footer');
      targets.forEach(function (el, idx) {
        el.classList.add('burn-target');
        if (burning) {
          setTimeout(function () {
            if (burning) el.classList.add('is-burned');
          }, idx * 220);
        } else {
          el.classList.remove('is-burned');
        }
      });

      if (burning) {
        spawnAshBurst();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSeasonalSnow);
  } else {
    initSeasonalSnow();
  }
})();
