const menu = document.querySelector('.menu');
const nav = document.querySelector('.top nav');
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

// Scroll-linked polish: progress line and back-to-top control.
let ticking = false;
function updateScrollUI() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${percent}%`;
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


// Product screenshot gallery lightbox.
const imageViewer = document.querySelector('.image-viewer');
const viewerImage = imageViewer?.querySelector('img');
document.querySelectorAll('.preview-shot').forEach(button => {
  button.addEventListener('click', () => {
    if (!imageViewer || !viewerImage) return;
    viewerImage.src = button.dataset.full || button.querySelector('img')?.src || '';
    viewerImage.alt = button.querySelector('img')?.alt || 'ADX Browser screenshot';
    if (typeof imageViewer.showModal === 'function') imageViewer.showModal();
  });
});
imageViewer?.querySelector('.viewer-close')?.addEventListener('click', () => imageViewer.close());
imageViewer?.addEventListener('click', event => {
  if (event.target === imageViewer) imageViewer.close();
});


// Interactive product tour: switch between supplied, real browser screenshots.
const tourContent = {
  launch: { kicker: 'A FOCUSED START', title: 'Your daily web, one click away.', description: 'Keep frequently used destinations close with the ADX quick-launch layout. Start a search or jump straight into the sites you use most.', points: ['Brave Search', 'Quick links', 'Keyboard shortcuts'], image: 'assets/preview-anime-blue.webp', alt: 'ADX Browser new tab quick launch screen' },
  tabs: { kicker: 'STAY IN CONTROL', title: 'Keep your browsing organized.', description: 'Use the tab layout that suits your workflow. Pin important pages, reorder tabs and reopen recently closed pages.', points: ['Side or top tabs', 'Pinned tabs', 'Reopen closed tabs'], image: 'assets/preview-anime-monochrome.webp', alt: 'ADX Browser interface with monochrome wallpaper' },
  wallpaper: { kicker: 'MAKE IT YOURS', title: 'A new tab with your atmosphere.', description: 'Personalize the new-tab experience with a wallpaper that makes the browser feel like your own space.', points: ['Custom wallpaper', 'Quick-launch layout', 'Personal visual style'], image: 'assets/preview-gta-theme.webp', alt: 'ADX Browser with a custom city sunset wallpaper' }
};
const tourTabs = [...document.querySelectorAll('.tour-tab')];
const tourImage = document.querySelector('#tour-screenshot');
const tourImageButton = document.querySelector('[data-tour-image]');
function selectTour(key) {
  const item = tourContent[key];
  if (!item) return;
  tourTabs.forEach(tab => {
    const active = tab.dataset.tour === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  const kicker = document.querySelector('#tour-kicker');
  const title = document.querySelector('#tour-title');
  const description = document.querySelector('#tour-description');
  const points = document.querySelector('#tour-points');
  if (kicker) kicker.textContent = item.kicker;
  if (title) title.textContent = item.title;
  if (description) description.textContent = item.description;
  if (points) points.replaceChildren(...item.points.map(point => { const span = document.createElement('span'); span.textContent = point; return span; }));
  if (tourImage) { tourImage.src = item.image; tourImage.alt = item.alt; }
  if (tourImageButton) tourImageButton.dataset.full = item.image;
}
tourTabs.forEach(tab => tab.addEventListener('click', () => selectTour(tab.dataset.tour)));
tourImageButton?.addEventListener('click', () => {
  if (!imageViewer || !viewerImage || !tourImage) return;
  viewerImage.src = tourImage.src;
  viewerImage.alt = tourImage.alt;
  if (typeof imageViewer.showModal === 'function') imageViewer.showModal();
});
