// Nav scroll state (only for pages with a transparent-over-hero nav)
const nav = document.getElementById('siteNav');
if (nav && nav.dataset.transparent === 'true') {
  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('solid');
      nav.classList.remove('on-dark');
    } else {
      nav.classList.remove('solid');
      nav.classList.add('on-dark');
    }
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
}

// Mobile nav toggle
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  }));
}

// Highlight current page link
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
  if (a.dataset.page === here) a.classList.add('current');
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
