// ============================================
// CLOCK & GREETING
// ============================================
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const clockEl = document.getElementById('clock');
  if (clockEl) clockEl.textContent = `${h}:${m}:${s}`;
}

function setGreeting() {
  const hour = new Date().getHours();
  const greetingEl = document.getElementById('greeting');
  if (!greetingEl) return;
  if (hour >= 5 && hour < 12)       greetingEl.textContent = '🌅 Chào buổi sáng!';
  else if (hour >= 12 && hour < 18)  greetingEl.textContent = '☀️ Chào buổi chiều!';
  else if (hour >= 18 && hour < 22)  greetingEl.textContent = '🌆 Chào buổi tối!';
  else                               greetingEl.textContent = '🌙 Chào đêm khuya!';
}

setGreeting();
updateClock();
setInterval(updateClock, 1000);

// ============================================
// ACTIVE NAV ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + section.id);
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNav);

// ============================================
// HAMBURGER MENU (MOBILE)
// ============================================
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});

// Close menu on link click
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

// ============================================
// HOBBY CARDS — TOGGLE DETAIL
// ============================================
const hobbyCards = document.querySelectorAll('.hobby-card');

hobbyCards.forEach(card => {
  card.addEventListener('click', () => {
    const isActive = card.classList.contains('active');
    // Close all
    hobbyCards.forEach(c => c.classList.remove('active'));
    // Toggle clicked
    if (!isActive) card.classList.add('active');
  });
});

// ============================================
// COLOR / THEME SWITCHER
// ============================================
const colorBtn = document.getElementById('colorBtn');
const colorPanel = document.getElementById('colorPanel');
const swatches = document.querySelectorAll('.swatch');

colorBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  colorPanel.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!colorPanel.contains(e.target) && e.target !== colorBtn) {
    colorPanel.classList.remove('open');
  }
});

swatches.forEach(swatch => {
  swatch.addEventListener('click', () => {
    const color = swatch.dataset.color;
    const isLight = swatch.dataset.light === 'true';

    document.documentElement.style.setProperty('--bg', color);

    if (isLight) {
      document.body.classList.add('light');
      // Derive alt color slightly lighter/darker
      document.documentElement.style.setProperty('--bg-alt', adjustColor(color, -10));
    } else {
      document.body.classList.remove('light');
      document.documentElement.style.setProperty('--bg-alt', adjustColor(color, 10));
    }

    // Highlight selected swatch
    swatches.forEach(s => s.style.outline = '');
    swatch.style.outline = '2px solid #f59e0b';
    swatch.style.outlineOffset = '2px';

    colorPanel.classList.remove('open');
  });
});

// Helper: slightly lighten/darken a hex color
function adjustColor(hex, amount) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .hobby-card, .project-card').forEach((el, i) => {
  el.style.animationPlayState = 'paused';
  el.style.animationDelay = `${i * 0.08}s`;
  observer.observe(el);
});

// ============================================
// SMOOTH SCROLL FOR NAVBAR BRAND
// ============================================
document.querySelector('.nav-logo').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
