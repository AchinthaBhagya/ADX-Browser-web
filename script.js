const menu = document.querySelector('.menu');
const nav = document.querySelector('.top nav');
const header = document.querySelector('.top');
const progress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');

menu?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.faq details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      document.querySelectorAll('.faq details').forEach(other => {
        if (other !== detail) other.open = false;
      });
    }
  });
});

// Scroll-linked polish: progress line, compact header and back-to-top control.
let ticking = false;
function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
  header?.classList.toggle('scrolled', window.scrollY > 24);
  backTop?.classList.toggle('visible', window.scrollY > 520);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollUI);
    ticking = true;
  }
}, { passive: true });
updateScrollUI();

// Reveal content as it enters the viewport, with a reduced-motion fallback.
const revealTargets = document.querySelectorAll(
  '.stats, .features > label, .features h2, .intro, .card, .privacy .split > *, .shortcuts > *, .download > *, .faq > *'
);
revealTargets.forEach(element => element.classList.add('reveal'));

if ('IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('in-view'));
}
