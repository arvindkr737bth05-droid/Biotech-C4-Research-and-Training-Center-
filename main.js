/* ==========================================================================
   BIOTECH C4 — MAIN JAVASCRIPT
   Handles: preloader, nav, theme toggle, counters, AOS init, forms,
            gallery lightbox, certificate verification, accordions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- Preloader ---------------- */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('loaded'), 350);
    });
    // Fallback in case load event already fired
    setTimeout(() => preloader.classList.add('loaded'), 1800);
  }

  /* ---------------- AOS init ---------------- */
  if (window.AOS) {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  } else {
    // Lightweight fallback reveal using IntersectionObserver
    const reveals = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    reveals.forEach(el => io.observe(el));
  }

  /* ---------------- Sticky navbar shadow ---------------- */
  const navbar = document.querySelector('.navbar');
  const onScrollNav = () => {
    if (!navbar) return;
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navActionsBtn = document.querySelector('.nav-actions .btn');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('open');
      navLinks.style.display = isOpen ? 'flex' : '';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'fixed';
      navLinks.style.top = '70px';
      navLinks.style.left = '16px';
      navLinks.style.right = '16px';
      navLinks.style.background = 'var(--bg-surface)';
      navLinks.style.borderRadius = '16px';
      navLinks.style.padding = '12px';
      navLinks.style.boxShadow = '0 20px 50px rgba(10,31,68,0.18)';
      navLinks.style.border = '1px solid var(--border-soft)';
      if (navActionsBtn) navActionsBtn.style.display = isOpen ? 'inline-flex' : '';
    });
    // Close menu when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          navToggle.classList.remove('open');
          navLinks.style.display = '';
        }
      });
    });
  }

  /* ---------------- Active nav link by current page ---------------- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* ---------------- Dark mode toggle ---------------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('biotechc4-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.setAttribute('data-theme', 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('biotechc4-theme', next);
    });
  }

  /* ---------------- Animated stat counters ---------------- */
  const counters = document.querySelectorAll('[data-counter]');
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-counter'));
    const decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals')) : 0;
    const duration = 1800;
    const start = performance.now();
    const startVal = 0;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = startVal + (target - startVal) * eased;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString('en-IN');
    }
    requestAnimationFrame(tick);
  };
  if (counters.length) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => counterIO.observe(c));
  }

  /* ---------------- Back to top ---------------- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 480) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    }, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- Generic form handling (newsletter, contact, registration, internship) ---------------- */
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const successEl = form.parentElement.querySelector('.form-success') || form.querySelector('.form-success');
      // Simple required-field validation feedback
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value || (field.type === 'checkbox' && !field.checked)) {
          valid = false;
          field.style.borderColor = '#c44040';
        } else {
          field.style.borderColor = '';
        }
      });
      if (!valid) return;
      if (successEl) {
        successEl.classList.add('show');
        successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      setTimeout(() => { if (successEl) successEl.classList.remove('show'); }, 6000);
    });
  });

  /* ---------------- Filter chips (Training Programs) ---------------- */
  const filterChips = document.querySelectorAll('.filter-chip');
  const filterCards = document.querySelectorAll('[data-category]');
  if (filterChips.length) {
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.getAttribute('data-filter');
        filterCards.forEach(card => {
          const cats = card.getAttribute('data-category');
          if (filter === 'all' || cats.includes(filter)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------------- Gallery lightbox + filter ---------------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.closest('.lightbox-close')) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
  }
  const galleryFilters = document.querySelectorAll('.gallery-filter-chip');
  if (galleryFilters.length) {
    galleryFilters.forEach(chip => {
      chip.addEventListener('click', () => {
        galleryFilters.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.getAttribute('data-filter');
        galleryItems.forEach(item => {
          const cat = item.getAttribute('data-gallery-category');
          item.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  /* ---------------- Accordion (FAQ) ---------------- */
  document.querySelectorAll('.accordion-head').forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.accordion-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------------- Certificate Verification ---------------- */
  const verifyForm = document.getElementById('verifyForm');
  if (verifyForm) {
    // Demo certificate database
    const certDB = {
      'BC4-2024-BT-1042': { name: 'Ananya Sharma', program: 'Industrial Biotechnology — Diploma', issued: '18 Jun 2024', duration: '6 Months', grade: 'A+ (Distinction)', status: 'valid' },
      'BC4-2023-MB-0871': { name: 'Rohan Verma', program: 'Molecular Biology — Certificate Course', issued: '02 Dec 2023', duration: '3 Months', grade: 'A (First Class)', status: 'valid' },
      'BC4-2024-IN-2210': { name: 'Priya Nair', program: 'Summer Research Internship', issued: '29 Aug 2024', duration: '8 Weeks', grade: 'Completed', status: 'valid' },
      'BC4-2022-BI-0455': { name: 'Karthik Iyer', program: 'Bioinformatics — Advanced Training', issued: '14 Mar 2022', duration: '4 Months', grade: 'A+ (Distinction)', status: 'valid' }
    };
    const resultBox = document.getElementById('verifyResult');
    const certInput = document.getElementById('certId');

    document.querySelectorAll('.verify-samples code').forEach(s => {
      s.addEventListener('click', () => { certInput.value = s.textContent; });
    });

    verifyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const id = certInput.value.trim().toUpperCase();
      resultBox.classList.remove('valid', 'invalid');
      resultBox.classList.add('show');
      const record = certDB[id];
      if (record) {
        resultBox.classList.add('valid');
        resultBox.innerHTML = `
          <div class="verify-status valid-text">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Certificate Verified — Authentic Record
          </div>
          <div class="verify-grid">
            <div class="verify-field"><span>Certificate ID</span><strong>${id}</strong></div>
            <div class="verify-field"><span>Candidate Name</span><strong>${record.name}</strong></div>
            <div class="verify-field"><span>Program</span><strong>${record.program}</strong></div>
            <div class="verify-field"><span>Duration</span><strong>${record.duration}</strong></div>
            <div class="verify-field"><span>Date Issued</span><strong>${record.issued}</strong></div>
            <div class="verify-field"><span>Result</span><strong>${record.grade}</strong></div>
          </div>`;
      } else {
        resultBox.classList.add('invalid');
        resultBox.innerHTML = `
          <div class="verify-status invalid-text">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>
            No Matching Record Found
          </div>
          <p style="margin:0;font-size:0.9rem;">We couldn't find a certificate with ID <strong>${id || '(empty)'}</strong>. Please check the ID printed on your certificate and try again, or contact <a href="mailto:certificates@biotechc4.in" class="text-blue">certificates@biotechc4.in</a> for assistance.</p>`;
      }
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ---------------- Internship application multi-step form ---------------- */
  const steps = document.querySelectorAll('.form-step');
  if (steps.length) {
    let currentStep = 0;
    const pips = document.querySelectorAll('.step-pip');
    const showStep = (i) => {
      steps.forEach((s, idx) => s.style.display = idx === i ? 'block' : 'none');
      pips.forEach((p, idx) => {
        p.classList.toggle('done', idx < i);
        p.classList.toggle('active', idx === i);
      });
    };
    document.querySelectorAll('.step-next').forEach(btn => {
      btn.addEventListener('click', () => {
        const stepEl = steps[currentStep];
        let valid = true;
        stepEl.querySelectorAll('[required]').forEach(f => {
          if (!f.value) { valid = false; f.style.borderColor = '#c44040'; } else { f.style.borderColor = ''; }
        });
        if (!valid) return;
        if (currentStep < steps.length - 1) { currentStep++; showStep(currentStep); }
      });
    });
    document.querySelectorAll('.step-prev').forEach(btn => {
      btn.addEventListener('click', () => { if (currentStep > 0) { currentStep--; showStep(currentStep); } });
    });
    showStep(currentStep);
  }

  /* ---------------- Year in footer ---------------- */
  document.querySelectorAll('.current-year').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------------- Brochure download (demo handler) ---------------- */
  document.querySelectorAll('#brochureBtn, #footerBrochureLink, .program-card .btn-ghost').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Thanks for your interest! The brochure download will be available once the live program catalogue is connected. Please contact us at info@biotechc4.in for the latest brochure.');
    });
  });

});
