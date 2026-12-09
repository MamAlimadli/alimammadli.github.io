import { profile, repositoryUrl } from './site-config.js';

const pages = [
  ['Home', './index.html'],
  ['Campus', './campus.html'],
  ['About Me', './about.html'],
  ['Projects', './projects.html'],
  ['Contact', './contact.html'],
  ['Personal Interests', './interests.html'],
];

function link(label, href, className) {
  const element = document.createElement('a');
  element.textContent = label;
  element.href = href;
  element.className = className;
  return element;
}

const header = document.querySelector('[data-site-header]');
const brand = link('Campus Portfolio', './index.html', 'brand');
const mark = document.createElement('span');
mark.className = 'brand-mark';
mark.setAttribute('aria-hidden', 'true');
mark.textContent = 'ADA';
brand.prepend(mark);

const nav = document.createElement('nav');
nav.className = 'site-nav';
nav.setAttribute('aria-label', 'Main navigation');
for (const [label, href] of pages) {
  const item = link(label, href, 'nav-link');
  if (new URL(item.href).pathname === new URL(location.href).pathname ||
      (label === 'Home' && location.pathname.endsWith('/'))) {
    item.setAttribute('aria-current', 'page');
  }
  nav.append(item);
}
header.append(brand, nav);

const footer = document.querySelector('[data-site-footer]');
const footerLabel = document.createElement('span');
footerLabel.textContent = 'ADA University Campus Portfolio';
footer.append(footerLabel);
if (repositoryUrl) footer.append(link('GitHub repository', repositoryUrl, 'footer-link'));

for (const element of document.querySelectorAll('[data-profile-name]')) {
  element.textContent = profile.name;
}
for (const element of document.querySelectorAll('[data-profile-introduction]')) {
  element.textContent = profile.introduction;
}

const portrait = document.querySelector('[data-profile-photo]');
if (portrait && profile.photo) {
  const photo = new Image();
  photo.alt = profile.name;
  photo.onload = () => portrait.replaceWith(photo);
  photo.className = portrait.className;
  photo.src = profile.photo;
}
