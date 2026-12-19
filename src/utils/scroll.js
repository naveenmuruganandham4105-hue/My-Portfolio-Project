export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navOffset = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
