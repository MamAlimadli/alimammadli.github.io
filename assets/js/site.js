import { profile, repositoryUrl } from './site-config.js';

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

const profileFields = {
  '[data-profile-initials]': profile.initials,
  '[data-profile-name]': profile.name,
  '[data-profile-introduction]': profile.introduction,
  '[data-profile-biography]': profile.biography,
};

for (const [selector, value] of Object.entries(profileFields)) {
  const element = document.querySelector(selector);
  if (element && value) element.textContent = value;
}

const repository = document.querySelector('[data-repository-url]');
if (repositoryUrl) repository.href = repositoryUrl;
else repository.hidden = true;

const portrait = document.querySelector('[data-profile-photo]');
if (portrait && profile.photo) {
  const photo = new Image();
  photo.alt = `Portrait of ${profile.name}`;
  photo.onload = () => {
    portrait.replaceWith(photo);
    document.querySelector('[data-photo-placeholder]').hidden = true;
  };
  photo.src = profile.photo;
}

function link(label, href) {
  const element = document.createElement('a');
  element.textContent = label;
  element.href = href;
  return element;
}

const email = document.querySelector('[data-profile-email]');
if (email && profile.email) {
  email.replaceChildren(link(profile.email, `mailto:${profile.email}`));
}

const social = document.querySelector('[data-profile-social]');
if (social && profile.socialLinks.length) {
  const list = document.createElement('ul');
  list.className = 'social-links';

  for (const { label, url } of profile.socialLinks) {
    if (!label || !/^https?:\/\//i.test(url)) continue;
    const item = document.createElement('li');
    item.append(link(label, url));
    list.append(item);
  }

  if (list.children.length) social.replaceChildren(list);
}
