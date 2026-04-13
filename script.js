/* ═══════════════════════════════════════════════════
   AHMAD ZAKI SYAFIQ — script.js
   Enhanced Interactions & Animations
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ════════════════════════════════════
  // PAGE NAVIGATION
  // ════════════════════════════════════
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

    const page    = document.getElementById('page-' + id);
    const navLink = document.getElementById('nav-' + id);
    if (page)    page.classList.add('active');
    if (navLink) navLink.classList.add('active');

    // close mobile menu
    const navLinks = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // trigger reveal for new page
    setTimeout(() => initReveal(), 100);

    // trigger counter animation on about page
    if (id === 'about') setTimeout(() => animateCounters(), 200);
  }

  // Expose globally
  window.showPage = showPage;

  // Set initial active nav
  const initialNav = document.getElementById('nav-about');
  if (initialNav) initialNav.classList.add('active');
  setTimeout(() => animateCounters(), 500);

  // BUKA LIGHTBOX
function openLightbox(img) {
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = img.src;
}

// TUTUP LIGHTBOX
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function loadVideo() {
  const url = document.getElementById("video-url-input").value;
  const video = document.getElementById("local-video");
  const source = document.getElementById("video-source");
  const placeholder = document.getElementById("video-placeholder");

  // kalau file lokal (mp4)
  if (url.endsWith(".mp4")) {
    source.src = url;
    video.load();

    video.style.display = "block";
    placeholder.style.display = "none";
  } else {
    alert("Gunakan file video lokal (.mp4)");
  }
}
  // ════════════════════════════════════
  // HAMBURGER MENU
  // ════════════════════════════════════
  window.toggleMenu = function() {
    const navLinks  = document.getElementById('nav-links');
    const hamburger = document.getElementById('hamburger');
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  };


  // ════════════════════════════════════
  // NAV SCROLL EFFECT + PROGRESS BAR
  // ════════════════════════════════════
  const nav = document.querySelector('nav');
  const progressBar = document.querySelector('.nav-progress');

  window.addEventListener('scroll', () => {
    // scrolled class
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  });


  // ════════════════════════════════════
  // SCROLL REVEAL (IntersectionObserver)
  // ════════════════════════════════════
  function initReveal() {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  initReveal();


  // ════════════════════════════════════
  // COUNTER ANIMATION
  // ════════════════════════════════════
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    const statNums = document.querySelectorAll('.stat-num');
    if (!statNums.length) return;
    countersAnimated = true;

    statNums.forEach(el => {
      const text    = el.textContent.trim();
      const match   = text.match(/(\d+)/);
      if (!match) return;

      const target  = parseInt(match[1]);
      const suffix  = text.replace(match[1], '');
      const duration = 1400;
      const start   = performance.now();

      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out-expo
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    });
  }


  // ════════════════════════════════════
  // STAGGER REVEAL — skill cards
  // ════════════════════════════════════
  document.querySelectorAll('.stagger > *').forEach((el, i) => {
    el.style.setProperty('--i', i);
  });


  // ════════════════════════════════════
  // VIDEO LOADER
  // ════════════════════════════════════
  window.loadVideo = function() {
    const raw     = document.getElementById('video-url-input').value.trim();
    const wrapper = document.getElementById('video-wrapper');
    if (!raw || !wrapper) return;

    const ytMatch = raw.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );

    wrapper.style.opacity = '0';
    wrapper.style.transform = 'scale(0.98)';

    setTimeout(() => {
      if (ytMatch) {
        const vid = ytMatch[1];
        wrapper.innerHTML = `<iframe class="yt-frame"
          src="https://www.youtube.com/embed/${vid}?autoplay=1&rel=0&color=white"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>`;
      } else {
        wrapper.innerHTML = `<video controls autoplay style="width:100%;height:100%;display:block;background:#000;">
          <source src="${raw}">
          <p style="color:white;padding:20px;text-align:center;">Browser Anda tidak mendukung tag video.</p>
        </video>`;
      }

      wrapper.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      wrapper.style.opacity    = '1';
      wrapper.style.transform  = 'scale(1)';
    }, 250);
  };

  // Enter key on video input
  const videoInput = document.getElementById('video-url-input');
  if (videoInput) {
    videoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') window.loadVideo();
    });
  }


  // ════════════════════════════════════
  // CONTACT FORM
  // ════════════════════════════════════
  window.sendForm = function() {
    const name    = document.getElementById('f-name')?.value.trim();
    const email   = document.getElementById('f-email')?.value.trim();
    const message = document.getElementById('f-message')?.value.trim();
    const btn     = document.querySelector('.btn-send');
    const success = document.getElementById('form-success');

    if (!name || !email || !message) {
      // shake animation on empty fields
      ['f-name','f-email','f-message'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value.trim()) {
          el.style.borderColor = '#e05c5c';
          el.style.boxShadow   = '0 0 0 3px rgba(224,92,92,0.15)';
          el.addEventListener('input', () => {
            el.style.borderColor = '';
            el.style.boxShadow   = '';
          }, { once: true });
        }
      });
      return;
    }

    // loading state
    if (btn) {
      btn.innerHTML = `<span>Mengirim...</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
        </svg>`;
      btn.style.pointerEvents = 'none';
    }

    // Simulate async send
    setTimeout(() => {
      // reset button
      if (btn) {
        btn.innerHTML = `<span>Kirim Pesan</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
          </svg>`;
        btn.style.pointerEvents = '';
      }

      // show success
      if (success) success.style.display = 'block';

      // clear fields
      ['f-name','f-email','f-subject','f-message'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      setTimeout(() => {
        if (success) {
          success.style.transition = 'opacity 0.5s';
          success.style.opacity    = '0';
          setTimeout(() => {
            success.style.display  = 'none';
            success.style.opacity  = '1';
          }, 500);
        }
      }, 4500);
    }, 1200);
  };


  // ════════════════════════════════════
  // GALLERY — lightbox-style click effect
  // ════════════════════════════════════
  document.querySelectorAll('.gallery-item').forEach((item, idx) => {
    item.addEventListener('click', () => {
      item.style.transform = 'scale(0.97)';
      setTimeout(() => item.style.transform = '', 200);
    });
  });


  // ════════════════════════════════════
  // FOOTER SCROLL TOP
  // ════════════════════════════════════
  window.scrollToTop = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  // ════════════════════════════════════
  // PARALLAX — about right panel
  // ════════════════════════════════════
  const aboutRight = document.querySelector('.about-right');
  if (aboutRight) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const deco = aboutRight.querySelector('.about-deco');
      if (deco) {
        deco.style.transform = `translateY(calc(-50% + ${scrolled * 0.04}px))`;
      }
    });
  }


  // ════════════════════════════════════
  // NAV LOGO click
  // ════════════════════════════════════
  const navLogo = document.querySelector('.nav-logo');
  if (navLogo) {
    navLogo.addEventListener('click', (e) => {
      e.preventDefault();
      showPage('about');
    });
  }

});
