/* ======================================================
   TB-BASS IR Store — Interactions
   ====================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- HEADER SCROLL ---------- */
  const header = document.querySelector('.header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- HAMBURGER MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const navOverlay = document.getElementById('navOverlay');
  if (hamburger && navOverlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navOverlay.classList.contains('active') ? 'hidden' : '';
    });
    navOverlay.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- SCROLL ANIMATIONS ---------- */
  const animEls = document.querySelectorAll('[data-animate]');
  if (animEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.dataset.delay || 0;
          setTimeout(() => e.target.classList.add('visible'), delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    animEls.forEach(el => io.observe(el));
  }

  /* ---------- WAVEFORM BARS ---------- */
  const buildBars = (id, count, minH, maxH) => {
    const container = document.getElementById(id);
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = (Math.random() * (maxH - minH) + minH) + 'px';
      container.appendChild(bar);
    }
  };
  buildBars('waveformDry', 50, 8, 60);
  buildBars('waveformWet', 50, 15, 95);

  /* ---------- COMPARATOR SLIDER ---------- */
  const slider = document.getElementById('comparatorSlider');
  const wetSide = document.getElementById('wetSide');
  if (slider && wetSide) {
    const track = slider.parentElement;
    let dragging = false;

    const move = (clientX) => {
      const rect = track.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      slider.style.left = pct + '%';
      wetSide.style.width = (100 - pct) + '%';
    };

    slider.addEventListener('mousedown', () => { dragging = true; });
    slider.addEventListener('touchstart', () => { dragging = true; }, { passive: true });
    window.addEventListener('mousemove', e => { if (dragging) move(e.clientX); });
    window.addEventListener('touchmove', e => { if (dragging) move(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mouseup', () => { dragging = false; });
    window.addEventListener('touchend', () => { dragging = false; });
  }

  /* ---------- PLAY BUTTONS ---------- */
  const btnDry = document.getElementById('btnPlayDry');
  const btnWet = document.getElementById('btnPlayWet');
  const pulse = (btn, label) => {
    if (!btn) return;
    btn.textContent = '⏸ Tocando…';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = label; btn.disabled = false; }, 3000);
  };
  if (btnDry) btnDry.addEventListener('click', () => pulse(btnDry, '▶ Sem IR'));
  if (btnWet) btnWet.addEventListener('click', () => pulse(btnWet, '▶ Com IR'));

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-item__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('active');

      // close all
      document.querySelectorAll('.faq-item').forEach(fi => {
        fi.classList.remove('active');
        fi.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        fi.querySelector('.faq-item__icon').textContent = '+';
      });

      // toggle clicked
      if (!isOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        item.querySelector('.faq-item__icon').textContent = '−';
      }
    });
  });

  /* ---------- PRODUCT FILTERS ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const productCards = document.querySelectorAll('[data-category]');
  filterBtns.forEach(fb => {
    fb.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      fb.classList.add('active');
      const f = fb.dataset.filter;
      productCards.forEach(card => {
        if (f === 'all') {
          card.classList.remove('hidden');
        } else {
          card.classList.toggle('hidden', !card.dataset.category.includes(f));
        }
      });
    });
  });

  /* ---------- PRODUCT CARD TILT ---------- */
  const tiltCards = document.querySelectorAll('.product-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) perspective(600px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          let current = 0;
          const step = Math.ceil(target / 60);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(interval); }
            el.textContent = current + suffix;
          }, 20);
          cIO.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => cIO.observe(c));
  }

  /* ---------- SOCIAL PROOF (bundle) ---------- */
  const bundleCountdown = document.getElementById('bundleCountdown');
  if (bundleCountdown) {
    bundleCountdown.textContent = Math.floor(Math.random() * 20 + 30);
  }

  /* ---------- SMOOTH SCROLL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
