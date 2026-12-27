/**
 * Professor Portfolio — Design 2 (Premium Institutional Academic Design)
 * Modular vanilla JavaScript for navigation, filters, abstracts, lightbox,
 * scroll-reveal animations, Back to Top button, and demonstration form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ---------- Dynamic Footer Year ---------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Sticky Header & Back to Top ---------- */
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 36);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const setNavOpen = (isOpen) => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('open', isOpen);
  };

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('open') &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setNavOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Active Navigation Link Tracking ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        });
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Generic Filter Button Helper ---------- */
  const setActiveFilter = (buttons, activeBtn) => {
    buttons.forEach((btn) => {
      const isActive = btn === activeBtn;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  };

  /* ---------- Course Level Filter ---------- */
  const courseButtons = Array.from(document.querySelectorAll('[data-course-filter]'));
  const courseCards = Array.from(document.querySelectorAll('#courseGrid .course-card'));

  courseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-course-filter');
      setActiveFilter(courseButtons, btn);

      courseCards.forEach((card) => {
        const level = card.getAttribute('data-level');
        const show = filter === 'all' || level === filter;
        card.hidden = !show;
      });
    });
  });

  /* ---------- Research & Publications Filter ---------- */
  const pubButtons = Array.from(document.querySelectorAll('[data-pub-filter]'));
  const pubCards = Array.from(document.querySelectorAll('#pubList .pub-card'));
  const pubCount = document.getElementById('pubCount');

  const updatePubCount = () => {
    if (!pubCount) return;
    const visible = pubCards.filter((card) => !card.hidden).length;
    pubCount.textContent = `Showing ${visible} sample ${visible === 1 ? 'entry' : 'entries'}`;
  };

  pubButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-pub-filter');
      setActiveFilter(pubButtons, btn);

      pubCards.forEach((card) => {
        const type = card.getAttribute('data-pub-type');
        card.hidden = filter !== 'all' && type !== filter;
      });
      updatePubCount();
    });
  });

  /* ---------- Expandable Publication Abstracts ---------- */
  const abstractButtons = Array.from(document.querySelectorAll('.abstract-toggle'));

  abstractButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.pub-card');
      const abstractEl = card ? card.querySelector('.pub-abstract') : null;
      const labelEl = btn.querySelector('span');
      if (!abstractEl) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      abstractEl.hidden = isExpanded;
      if (labelEl) {
        labelEl.textContent = isExpanded ? 'View Summary' : 'Hide Summary';
      }
    });
  });

  /* ---------- Gallery Filter & Lightbox ---------- */
  const galleryButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryCards = Array.from(document.querySelectorAll('#galleryGrid .gallery-card'));

  galleryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-gallery-filter');
      setActiveFilter(galleryButtons, btn);

      let visibleCount = 0;
      galleryCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (galleryGrid) {
        galleryGrid.classList.toggle('filtered-single', visibleCount === 1);
      }
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  let lastFocusedEl = null;

  const openLightbox = (card) => {
    if (!lightbox || !lightboxImg) return;
    const img = card.querySelector('img');
    const cat = card.querySelector('.gallery-cat');
    const title = card.querySelector('h3');
    const desc = card.querySelector('figcaption p');

    lastFocusedEl = document.activeElement;
    lightboxImg.src = img ? img.currentSrc || img.src : '';
    lightboxImg.alt = img ? img.alt : '';
    if (lightboxCat) lightboxCat.textContent = cat ? cat.textContent : '';
    if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
    if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ---------- Contact Form Client-Side Validation ---------- */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    const fields = {
      senderName: {
        el: document.getElementById('senderName'),
        err: document.getElementById('nameError'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.')
      },
      senderEmail: {
        el: document.getElementById('senderEmail'),
        err: document.getElementById('emailError'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ''
            : 'Please enter a valid email address.'
      },
      inquiryTopic: {
        el: document.getElementById('inquiryTopic'),
        err: document.getElementById('topicError'),
        validate: (v) => (v.trim() !== '' ? '' : 'Please choose an inquiry category.')
      },
      senderMessage: {
        el: document.getElementById('senderMessage'),
        err: document.getElementById('messageError'),
        validate: (v) =>
          v.trim().length >= 10
            ? ''
            : 'Please write a brief message (at least 10 characters).'
      }
    };

    const validateField = (key) => {
      const f = fields[key];
      if (!f || !f.el || !f.err) return true;
      const msg = f.validate(f.el.value);
      f.err.textContent = msg;
      f.el.classList.toggle('invalid', msg !== '');
      return msg === '';
    };

    Object.keys(fields).forEach((key) => {
      const field = fields[key];
      if (field.el) {
        field.el.addEventListener('blur', () => validateField(key));
        field.el.addEventListener('input', () => {
          if (field.el.classList.contains('invalid')) validateField(key);
        });
      }
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        if (formFeedback) formFeedback.hidden = true;
        const firstInvalid = contactForm.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = fields.senderName.el.value.trim();
      const topic = fields.inquiryTopic.el.value;

      if (formFeedback) {
        formFeedback.textContent =
          `Thank you, ${name}. Your sample "${topic}" inquiry passed validation. Because this is a static demonstration website, no message was transmitted externally.`;
        formFeedback.hidden = false;
      }
      contactForm.reset();
    });
  }
});
