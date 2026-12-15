const navigation = document.querySelector('#navigation');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  navigation.classList.toggle('is-open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const hero = document.querySelector('.hero');
const lamp = document.querySelector('.pl-wrap');
const light = lamp.querySelector('.pl-button');

light.addEventListener('click', () => {
  const lit = lamp.classList.toggle('is-on');
  hero.classList.toggle('is-evening', !lit);
  document.body.classList.toggle('is-lit', lit);
  light.setAttribute('aria-pressed', String(lit));
});

const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.07 });
  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top >= innerHeight) {
      element.dataset.reveal ||= 'up';
      element.classList.add('animate-on-scroll');
      if (element.matches('.service, .region, .steps li')) {
        const position = Array.from(element.parentElement.children).indexOf(element);
        element.style.setProperty('--d', String(position % 2));
      }
      observer.observe(element);
    }
  }
}

const gallery = document.querySelector('.gallery-track');
const cards = Array.from(gallery.querySelectorAll('.gallery-card'));
const filters = Array.from(document.querySelectorAll('[data-filter]'));
const galleryCount = document.querySelector('.gallery-count');
const formatCount = new Intl.NumberFormat('ar-SA');
const previous = document.querySelector('[data-scroll="previous"]');
const next = document.querySelector('[data-scroll="next"]');

function updateGalleryControls() {
  const offset = Math.max(0, -gallery.scrollLeft);
  const end = gallery.scrollWidth - gallery.clientWidth;
  previous.disabled = offset < 2;
  next.disabled = offset >= end - 2;
}

gallery.addEventListener('scroll', updateGalleryControls, { passive: true });
window.addEventListener('resize', updateGalleryControls);
updateGalleryControls();
const dialog = document.querySelector('.lightbox');
const image = dialog.querySelector('img');
const caption = dialog.querySelector('#preview-caption');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const option of filters) option.setAttribute('aria-pressed', String(option === filter));
    for (const card of cards) card.hidden = filter.dataset.filter !== 'all' && card.dataset.category !== filter.dataset.filter;
    const visible = cards.filter(card => !card.hidden).length;
    galleryCount.textContent = visible === 2 ? 'تصوّران' : formatCount.format(visible) + ' تصوّرات';
    gallery.scrollTo({ left: 0, behavior: 'instant' });
    updateGalleryControls();
  });
}

for (const arrow of document.querySelectorAll('[data-scroll]')) {
  arrow.addEventListener('click', () => {
    const card = cards.find(item => !item.hidden);
    if (!card) return;
    const distance = card.offsetWidth + parseFloat(getComputedStyle(gallery).columnGap);
    gallery.scrollBy({
      left: arrow.dataset.scroll === 'next' ? -distance : distance,
      behavior: motion.matches ? 'instant' : 'smooth'
    });
  });
}

for (const card of cards) {
  card.addEventListener('click', () => {
    const text = card.querySelector('strong').textContent;
    image.src = card.querySelector('img').src;
    image.alt = text;
    caption.textContent = text;
    dialog.showModal();
  });
}
dialog.querySelector('.close-preview').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const form = document.querySelector('.brief');
const result = form.querySelector('.brief-result');
const output = result.querySelector('textarea');
const status = form.querySelector('.brief-status');

function clearDraft() {
  result.hidden = true;
  status.textContent = '';
}

for (const link of document.querySelectorAll('[data-service], [data-city]')) {
  link.addEventListener('click', () => {
    const field = link.hasAttribute('data-service') ? 'service' : 'city';
    form.elements[field].value = link.dataset[field];
    clearDraft();
  });
}

form.addEventListener('input', clearDraft);

form.addEventListener('submit', event => {
  event.preventDefault();
  const { service, city, details } = form.elements;
  if (!city.value.trim() || !details.value.trim()) {
    status.textContent = 'أدخل المدينة ونبذة عن المشروع.';
    return;
  }
  output.value = [
    'السلام عليكم، أرغب في الاستفسار عن مشروع.',
    'الخدمة: ' + service.value,
    'المدينة: ' + city.value.trim(),
    'نبذة: ' + details.value.trim()
  ].join('\n');
  result.hidden = false;
  status.textContent = 'النص جاهز للنسخ والإرسال عبر إنستغرام.';
});

result.querySelector('.copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = 'تم نسخ نص الرسالة.';
  } catch {
    output.select();
    status.textContent = 'حددت لك نص الرسالة لتنسخه يدويًا.';
  }
});
