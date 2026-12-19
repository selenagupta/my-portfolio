/* ================================================================
   SELENA GUPTA — PORTFOLIO  |  main.js
   ================================================================ */

'use strict';

// ── Year in footer ─────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Sticky header ──────────────────────────────────────────────
const header = document.getElementById('header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 20);
  highlightActiveSection();
}

window.addEventListener('scroll', onScroll, { passive: true });

// ── Mobile nav toggle ──────────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const open = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// ── Active section highlight ───────────────────────────────────
function highlightActiveSection() {
  const sections = document.querySelectorAll('main section[id]');
  const links    = navLinks.querySelectorAll('a');
  let currentId  = '';

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top <= 120) currentId = section.id;
  });

  links.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${currentId}`
    );
  });
}

// ── Intersection Observer — fade-in ───────────────────────────
// Skipped for visitors who ask for reduced motion.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.about-grid, .project, .skill-category, .timeline-item, .education, .contact-links'
).forEach(el => {
  if (reduceMotion) return;
  el.classList.add('fade-in');
  observer.observe(el);
});
