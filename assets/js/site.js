import { profile, contact, repositoryUrl } from './site-config.js';

const header = document.querySelector('[data-site-header]');
const toggle = header.querySelector('.menu-toggle');

function setMenuExpanded(expanded) {
  toggle.setAttribute('aria-expanded', String(expanded));
}

toggle.addEventListener('click', () => {
  setMenuExpanded(toggle.getAttribute('aria-expanded') !== 'true');
});

header.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
  setMenuExpanded(false);
  toggle.focus();
});

document.addEventListener('pointerdown', event => {
  if (!header.contains(event.target)) setMenuExpanded(false);
});

header.dataset.menuReady = '';

for (const [field, value] of Object.entries(profile)) {
  for (const element of document.querySelectorAll(`[data-profile-${field}]`)) {
    element.textContent = value;
  }
}

const repository = document.querySelector('[data-repository-url]');
if (repositoryUrl) repository.href = repositoryUrl;
else repository.hidden = true;

for (const element of document.querySelectorAll('[data-contact]')) {
  const setting = contact[element.dataset.contact];
  if (!setting) continue;
  let url;
  try {
    url = new URL(setting.href);
  } catch {
    continue;
  }
  if (!['https:', 'mailto:'].includes(url.protocol)) continue;

  const link = element instanceof HTMLAnchorElement ? element : document.createElement('a');
  link.href = url.href;
  link.textContent = setting.label;
  if (url.protocol === 'https:') {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  if (link !== element) element.replaceWith(link);
}
