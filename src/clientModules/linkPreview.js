import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import siteConfig from '@generated/docusaurus.config';

const MaxLength = 100;
const Gap = 8;
const Margin = 16;
const ShowDelay = 240;
const HideDelay = 200;

const PreviewSelector =
  '.markdown a[href]:not(.hash-link):not(.zoomable-image):not(.changelog-version__link):not(.entry-tab)';

function createCard() {
  const card = document.createElement('div');
  card.className = 'link-preview';
  card.hidden = true;
  const title = document.createElement('div');
  title.className = 'link-preview__title';
  const text = document.createElement('div');
  text.className = 'link-preview__body';
  card.append(title, text);
  document.body.append(card);
  return { card, title, text };
}

function entryKey(link) {
  const url = new URL(link.href);
  if (url.origin !== window.location.origin) return null;
  if (!url.pathname.startsWith(`${siteConfig.baseUrl}docs/`)) return null;
  return url.pathname.replace(/\/$/, '') + decodeURIComponent(url.hash);
}

function findEntry(index, key) {
  const position = index.findIndex((entry) => entry.url === key);
  if (position < 0) return null;
  const entry = index[position];
  if (entry.summary || entry.text || entry.heading) return entry;
  const next = index[position + 1];
  return next && next.page === entry.page ? { ...next, heading: '' } : entry;
}

function place(card, link) {
  const rect = link.getBoundingClientRect();
  const width = card.offsetWidth;
  const left = Math.min(rect.left, window.innerWidth - width - Margin);
  const below = rect.bottom + Gap;
  const fitsBelow = below + card.offsetHeight < window.innerHeight - Margin;
  card.style.left = `${Math.max(Margin, left)}px`;
  card.style.top = `${fitsBelow ? below : rect.top - Gap - card.offsetHeight}px`;
}

if (ExecutionEnvironment.canUseDOM && window.matchMedia('(hover: hover)').matches) {
  let index = null;
  let requested = false;
  let hovered = null;
  let parts = null;

  let showTimer = 0;
  let hideTimer = 0;

  const hide = () => {
    window.clearTimeout(showTimer);
    window.clearTimeout(hideTimer);
    hovered = null;
    if (parts) parts.card.hidden = true;
  };

  const keep = () => window.clearTimeout(hideTimer);

  const hideSoon = () => {
    window.clearTimeout(showTimer);
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(hide, HideDelay);
  };

  const createHoverableCard = () => {
    const created = createCard();
    created.card.addEventListener('mouseenter', keep);
    created.card.addEventListener('mouseleave', hideSoon);
    return created;
  };

  const show = (link) => {
    if (!index || hovered !== link) return;
    const key = entryKey(link);
    const entry = key && findEntry(index, key);
    const body = entry && (entry.summary || entry.text);
    if (!entry || !body) return;
    parts ??= createHoverableCard();
    parts.title.textContent = entry.heading ? `${entry.page} › ${entry.heading}` : entry.page;
    parts.text.textContent = body.length > MaxLength ? `${body.slice(0, MaxLength)}…` : body;
    parts.card.hidden = false;
    place(parts.card, link);
  };

  const scheduleShow = (link) => {
    window.clearTimeout(showTimer);
    showTimer = window.setTimeout(() => show(link), ShowDelay);
  };

  document.addEventListener('mouseover', (event) => {
    const link = event.target.closest?.(PreviewSelector);
    if (!link || link.closest('.changelog-toc')) return;
    keep();
    if (link === hovered) return;
    hovered = link;
    if (!requested) {
      requested = true;
      fetch(`${siteConfig.baseUrl}search-index.json`)
        .then((response) => response.json())
        .then((entries) => {
          index = entries;
          if (hovered === link) scheduleShow(link);
        })
        .catch(() => {
          index = [];
        });
      return;
    }
    scheduleShow(link);
  });

  document.addEventListener('mouseout', (event) => {
    if (hovered && hovered.contains(event.target) && !hovered.contains(event.relatedTarget)) hideSoon();
  });
  document.addEventListener('scroll', hide, { passive: true });
  document.addEventListener('click', (event) => {
    if (!parts?.card.contains(event.target)) hide();
  });
}
