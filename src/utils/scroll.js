export function scrollToSection(hash, offset = 80) {
  if (!hash || hash === '#') return;
  const target = document.querySelector(hash);
  if (target) {
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  }
}

export function handleAnchorClick(event, href) {
  if (!href?.startsWith('#')) return false;
  if (href === '#') return false;
  const target = document.querySelector(href);
  if (target) {
    event.preventDefault();
    scrollToSection(href);
    return true;
  }
  return false;
}
