/* =============================================
   PLAYA NUEVA ROMANA — Premium JS Interactions
   ============================================= */

'use strict';

// ─── NAVBAR SCROLL BEHAVIOUR ───────────────────
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ─── HAMBURGER MENU ───────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.display = open ? 'none' : 'flex';

  if (!open) {
    navLinks.style.flexDirection  = 'column';
    navLinks.style.position       = 'fixed';
    navLinks.style.top            = '72px';
    navLinks.style.left           = '0';
    navLinks.style.right          = '0';
    navLinks.style.background     = 'rgba(255,255,255,0.97)';
    navLinks.style.backdropFilter = 'blur(20px)';
    navLinks.style.padding        = '24px 32px';
    navLinks.style.gap            = '6px';
    navLinks.style.boxShadow      = '0 20px 60px rgba(10,61,98,0.14)';
    navLinks.style.zIndex         = '999';
    navLinks.querySelectorAll('.nav-link').forEach(l => {
      l.style.color = 'var(--text-dark)';
    });
  }
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 768) navLinks.style.display = 'none';
  });
});

// ─── SCROLL REVEAL ANIMATIONS ─────────────────
const revealElements = document.querySelectorAll(
  '.reveal-fade, .reveal-up, .reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Hero text triggers immediately (in view on load)
document.querySelectorAll('.hero .reveal-fade').forEach(el => {
  setTimeout(() => el.classList.add('is-visible'), 200);
});

// ─── SUBTLE PARALLAX ON HERO MOSAIC ──────────
const mosaicItems = document.querySelectorAll('.mosaic-item');

let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      mosaicItems.forEach(item => {
        const speed = parseFloat(item.dataset.parallax || 0.04);
        const offset = scrollY * speed;
        const img = item.querySelector('img');
        if (img) img.style.transform = `scale(1.08) translateY(${offset}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// ─── SMOOTH ANCHOR SCROLLING ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── SEARCH BUTTON PULSE ─────────────────────
const searchBtn = document.getElementById('searchBtn');
searchBtn.addEventListener('click', () => {
  // Ripple effect
  searchBtn.style.transform = 'scale(0.9)';
  setTimeout(() => { searchBtn.style.transform = ''; }, 200);
  // Future: open search modal
});

// ─── CARD TILT EFFECT ON HOVER ───────────────
const activityCards = document.querySelectorAll('.activity-card');

activityCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `translateY(-12px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ─── GASTRO GRID — STAGGER REVEAL ────────────
const gastroItems = document.querySelectorAll('.gastro-item');
const gastroObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
      }, i * 80);
      gastroObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

gastroItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'scale(0.95)';
  item.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  gastroObserver.observe(item);
});

// ─── FOOTER WAVE SUBTLE ANIMATION ─────────────
const footerWavePath = document.querySelector('.footer-wave path');
if (footerWavePath) {
  let wavePhase = 0;
  function animateWave() {
    wavePhase += 0.01;
    const amp = 6 * Math.sin(wavePhase);
    footerWavePath.setAttribute('d',
      `M0,${40 + amp} C240,${-amp} 480,${80 + amp} 720,${40} C960,${-amp} 1200,${80 + amp} 1440,${40 + amp} L1440,0 L0,0 Z`
    );
    requestAnimationFrame(animateWave);
  }
  animateWave();
}

// ─── PAGE LOAD TRANSITION ─────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
