/* =====================
   ANTHONY CHALET PORTFOLIO
   script.js
   ===================== */

// ── Nav scroll effect ──────────────────────────────────────
const nav = document.getElementById('nav');

const handleNavScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
};
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ── Mobile nav toggle ──────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Intersection Observer: hero reveals ───────────────────
const revealEls = document.querySelectorAll('.reveal');

const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        heroObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach(el => heroObserver.observe(el));

// Trigger hero reveals on load
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    revealEls.forEach(el => {
      if (isInViewport(el)) el.classList.add('visible');
    });
  }, 100);
});

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

// ── Intersection Observer: section fade-ins ───────────────
function addFadeIn(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('fade-in');
  });
}

addFadeIn('.about__grid');
addFadeIn('.timeline__item');
addFadeIn('.project-card');
addFadeIn('.skill-group');
addFadeIn('.contact__inner');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children slightly
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80);
        sectionObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.fade-in').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  sectionObserver.observe(el);
});

// ── Active nav link highlighting ──────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--teal)'
            : '';
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

sections.forEach(s => activeObserver.observe(s));

// ── Smooth teal cursor dot (desktop only) ─────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: var(--teal);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s ease, opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(dot);

  let mx = 0, my = 0, dx = 0, dy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; });

  function animateDot() {
    dx += (mx - dx) * 0.18;
    dy += (my - dy) * 0.18;
    dot.style.left = `${dx}px`;
    dot.style.top = `${dy}px`;
    requestAnimationFrame(animateDot);
  }
  animateDot();

  // Scale dot on interactive elements
  document.querySelectorAll('a, button, .project-card, .skill-pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(3)';
      dot.style.opacity = '0.4';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      dot.style.opacity = '1';
    });
  });
}
