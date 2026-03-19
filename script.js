/**
 * ============================================================
 *  ZIKEL AURÉA COSMETICS — script.js
 *  Luxury Skincare Brand — Interactive JavaScript
 * ============================================================
 *
 *  Features:
 *  1.  Sticky Navbar (scroll-based class toggle)
 *  2.  Mobile Hamburger Menu (toggle + close-on-link)
 *  3.  Smooth Scroll Navigation (offset for fixed navbar)
 *  4.  Scroll Reveal Animations (IntersectionObserver)
 *  5.  Fade-in Animations (hero elements)
 *  6.  Button Ripple Effect (all .btn-ripple elements)
 *  7.  Newsletter Form (validation + success state)
 *  8.  Back-to-Top Button (show/hide + smooth scroll)
 *  9.  Product Card Interactions (Add to Bag toast)
 * 10.  Ingredient Card Hover Enhancement
 * 11.  Parallax Orb Effect (subtle mouse tracking)
 * 12.  Active Nav Link Highlighting (scroll spy)
 * ============================================================
 */

'use strict';

/* ── Utility helpers ──────────────────────────────────────── */
const $ = (selector, ctx = document) => ctx.querySelector(selector);
const $$ = (selector, ctx = document) => [...ctx.querySelectorAll(selector)];

/** Clamp a number between min and max */
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/* ── DOM Ready ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initRipple();
  initBackToTop();
  initNewsletter();
  initProductCards();
  initParallaxOrbs();
  initScrollSpy();
  initHeroCounters();
});

/* ===========================================================
   1. STICKY NAVBAR
   =========================================================== */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 80;

  const updateNavbar = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Throttled scroll listener
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateNavbar();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Run on load to handle page refresh mid-scroll
  updateNavbar();
}

/* ===========================================================
   2. MOBILE HAMBURGER MENU
   =========================================================== */
function initMobileMenu() {
  const hamburger  = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  const mobileLinks = $$('[data-close]', mobileMenu || document);

  if (!hamburger || !mobileMenu) return;

  /** Toggle open/closed state */
  const toggleMenu = (forceClose = false) => {
    const isOpen = hamburger.classList.contains('open');
    const shouldOpen = forceClose ? false : !isOpen;

    hamburger.classList.toggle('open', shouldOpen);
    mobileMenu.classList.toggle('open', shouldOpen);
    hamburger.setAttribute('aria-expanded', shouldOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggleMenu());

  // Close menu when a navigation link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('open')) {
      toggleMenu(true);
    }
  });

  // Close menu when clicking outside (on overlay)
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) toggleMenu(true);
  });
}

/* ===========================================================
   3. SMOOTH SCROLL NAVIGATION
   =========================================================== */
function initSmoothScroll() {
  const NAV_HEIGHT = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '76',
    10
  );

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT - 10;

    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth',
    });
  });
}

/* ===========================================================
   4. SCROLL REVEAL ANIMATIONS
   =========================================================== */
function initScrollReveal() {
  const revealEls = $$('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Animate once
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.12,
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ===========================================================
   5. BUTTON RIPPLE EFFECT
   =========================================================== */
function initRipple() {
  // Delegate event to document for dynamically added buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-ripple');
    if (!btn) return;

    // Remove existing ripple circles
    $$('.ripple-circle', btn).forEach(r => r.remove());

    const rect   = btn.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height) * 2;
    const x      = e.clientX - rect.left - size / 2;
    const y      = e.clientY - rect.top  - size / 2;

    const ripple = document.createElement('span');
    ripple.classList.add('ripple-circle');
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
    `;

    btn.appendChild(ripple);

    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

/* ===========================================================
   6. BACK-TO-TOP BUTTON
   =========================================================== */
function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  const SHOW_THRESHOLD = 400;

  const updateVisibility = () => {
    btn.classList.toggle('show', window.scrollY > SHOW_THRESHOLD);
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateVisibility();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===========================================================
   7. NEWSLETTER FORM
   =========================================================== */
function initNewsletter() {
  const form    = $('#newsletterForm');
  const input   = $('#emailInput');
  const success = $('#newsletterSuccess');

  if (!form || !input || !success) return;

  /** Simple email regex validator */
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = input.value.trim();

    // Clear previous error state
    input.style.borderColor = '';

    if (!email) {
      shakeInput(input);
      input.focus();
      return;
    }

    if (!isValidEmail(email)) {
      shakeInput(input);
      input.focus();
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate submission (replace with real API call)
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Subscribing...';

    setTimeout(() => {
      // Show success state
      form.style.display = 'none';
      success.classList.add('show');
      showToast('Welcome to the Glow Community! 🌟', 'success');

      submitBtn.disabled = false;
    }, 900);
  });

  /** Shake animation on invalid input */
  function shakeInput(el) {
    el.style.borderColor = 'rgba(255,80,80,0.6)';
    el.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 400, easing: 'ease-out' }
    );
  }
}

/* ===========================================================
   8. PRODUCT CARDS — Add to Bag Interaction
   =========================================================== */
function initProductCards() {
  $$('.btn-add').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.product-card');
      const name = card ? $('.product-name', card)?.textContent : 'Product';

      // Visual feedback
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
      btn.style.background = 'linear-gradient(135deg, #2e7d32, #43a047)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 1800);

      showToast(`${name} added to your bag! 🛍️`, 'success');
    });
  });

  // Quick View buttons
  $$('.quick-view').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const name = card ? $('.product-name', card)?.textContent : 'Product';
      showToast(`Viewing "${name}" — coming soon! ✨`, 'info');
    });
  });
}

/* ===========================================================
   9. TOAST NOTIFICATION
   =========================================================== */
function showToast(message, type = 'success') {
  // Remove existing toasts
  $$('.toast-notification').forEach(t => t.remove());

  const colors = {
    success: 'linear-gradient(135deg, #C84A1A, #FF6A2E)',
    error:   'linear-gradient(135deg, #c62828, #e53935)',
    info:    'linear-gradient(135deg, #1565C0, #1976D2)',
  };

  const icons = {
    success: 'fa-circle-check',
    error:   'fa-circle-xmark',
    info:    'fa-circle-info',
  };

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.success}"></i>
    <span>${message}</span>
  `;

  toast.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 24px;
    z-index: 9999;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 22px;
    background: ${colors[type] || colors.success};
    color: #fff;
    border-radius: 50px;
    font-family: 'Poppins', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    max-width: 360px;
    transform: translateY(20px);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease;
    pointer-events: none;
  `;

  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity   = '1';
    });
  });

  // Animate out and remove
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity   = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ===========================================================
   10. PARALLAX ORB EFFECT (Mouse Tracking)
   =========================================================== */
function initParallaxOrbs() {
  const orbs = $$('.hero-orb, .newsletter-orb');
  if (!orbs.length) return;

  // Only on pointer devices (no touch)
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  if (isTouchDevice) return;

  const hero = $('.hero');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const cx   = (e.clientX - rect.left)  / rect.width  - 0.5; // -0.5 to 0.5
    const cy   = (e.clientY - rect.top)   / rect.height - 0.5;

    $$('.hero-orb').forEach((orb, i) => {
      const factor = (i + 1) * 18;
      const tx = clamp(cx * factor, -40, 40);
      const ty = clamp(cy * factor, -30, 30);
      orb.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  });

  hero.addEventListener('mouseleave', () => {
    $$('.hero-orb').forEach(orb => {
      orb.style.transform = '';
    });
  });
}

/* ===========================================================
   11. SCROLL SPY — Active Nav Link
   =========================================================== */
function initScrollSpy() {
  const sections  = $$('section[id], div[id]').filter(el => el.id);
  const navLinks  = $$('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;

        navLinks.forEach((link) => {
          const linkHref = link.getAttribute('href');
          if (linkHref === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));
}

/* ===========================================================
   12. HERO COUNTER ANIMATION
   =========================================================== */
function initHeroCounters() {
  const stats = $$('.stat-num');
  if (!stats.length) return;

  const parseTarget = (text) => {
    const num    = parseFloat(text.replace(/[^0-9.]/g, ''));
    const suffix = text.replace(/[0-9.]/g, '').trim();
    return { num, suffix };
  };

  const animateCounter = (el, target, suffix, duration = 1800) => {
    const start     = 0;
    const startTime = performance.now();

    const easeOut = (t) => 1 - Math.pow(1 - t, 3); // cubic ease out

    const step = (now) => {
      const elapsed  = now - startTime;
      const progress = clamp(elapsed / duration, 0, 1);
      const value    = Math.round(easeOut(progress) * target);

      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix; // Ensure exact final value
      }
    };

    requestAnimationFrame(step);
  };

  // Run counters when hero is visible
  const hero = $('.hero');
  if (!hero) return;

  const heroObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        stats.forEach(el => {
          const original = el.textContent.trim();
          const { num, suffix } = parseTarget(original);
          animateCounter(el, num, suffix, 2000);
        });
        heroObserver.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  heroObserver.observe(hero);
}

/* ===========================================================
   13. ACTIVE NAV LINK CSS INJECTION
       Adds subtle underline style for active state
   =========================================================== */
(function injectActiveNavStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--sunset-orange) !important;
    }
    .nav-link.active::after {
      width: 100% !important;
    }
    .scrolled .nav-link.active {
      color: var(--burnt-orange) !important;
    }
  `;
  document.head.appendChild(style);
})();

/* ===========================================================
   14. INGREDIENT CARD — Enhanced Hover Labels
   =========================================================== */
(function initIngredientHover() {
  document.addEventListener('DOMContentLoaded', () => {
    $$('.ingredient-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        const tags = $$('.ingredient-tags span', card);
        tags.forEach((tag, i) => {
          tag.style.transitionDelay = `${i * 60}ms`;
          tag.style.transform = 'translateY(-3px)';
        });
      });
      card.addEventListener('mouseleave', () => {
        const tags = $$('.ingredient-tags span', card);
        tags.forEach(tag => {
          tag.style.transitionDelay = '0ms';
          tag.style.transform = '';
        });
      });
    });
  });
})();

/* ===========================================================
   15. PRODUCT IMAGE PLACEHOLDER — Dynamic Color Glow
   =========================================================== */
(function initProductGlow() {
  $$('.product-card').forEach(card => {
    const placeholder = $('.product-placeholder', card);
    if (!placeholder) return;

    const color = placeholder.dataset.color || '#FF6A2E';

    card.addEventListener('mouseenter', () => {
      placeholder.style.background =
        `radial-gradient(circle at 60% 40%, ${color}33 0%, ${color}11 50%, #FFF6F0 100%)`;
    });
    card.addEventListener('mouseleave', () => {
      placeholder.style.background = '';
    });
  });
})();

/* ===========================================================
   16. FOOTER — Reveal Animation on Load
   =========================================================== */
window.addEventListener('load', () => {
  const footer = $('.footer');
  if (!footer) return;

  const footerObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        $$('.footer-col', footer).forEach((col, i) => {
          col.style.opacity = '0';
          col.style.transform = 'translateY(24px)';
          col.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              col.style.opacity   = '1';
              col.style.transform = 'translateY(0)';
            });
          });
        });
        footerObserver.disconnect();
      }
    },
    { threshold: 0.15 }
  );

  footerObserver.observe(footer);
});

/* ===========================================================
   17. SCROLL PROGRESS INDICATOR (optional top bar)
   =========================================================== */
(function initScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.id = 'scrollProgress';
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    width: 0%;
    background: linear-gradient(90deg, #C84A1A, #FF6A2E, #FFD1B3);
    z-index: 9999;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${clamp(scrollPercent, 0, 100)}%`;
  }, { passive: true });
})();

/* ===========================================================
   18. SOCIAL LINKS — Stagger animation on hover
   =========================================================== */
document.addEventListener('mouseover', (e) => {
  const socialLinks = e.target.closest('.social-links');
  if (!socialLinks) return;

  $$('.social-link', socialLinks).forEach((link, i) => {
    link.style.transitionDelay = `${i * 40}ms`;
  });
});

document.addEventListener('mouseout', (e) => {
  if (!e.target.closest('.social-links')) return;
  $$('.social-link').forEach(link => {
    link.style.transitionDelay = '0ms';
  });
});

/* ===========================================================
   CONSOLE SIGNATURE
   =========================================================== */
console.log(
  '%c✨ ZIKEL AURÉA Cosmetics %c— Built with elegance ',
  'color:#FF6A2E; font-family:serif; font-size:16px; font-weight:bold;',
  'color:#C84A1A; font-family:sans-serif; font-size:13px;'
);
