const links = [...document.querySelectorAll('.docs-sidebar nav a[href^="#"]')];
const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
function updateNavigation() {
  const offset = window.innerWidth <= 720 ? 40 : 110;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) active = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1);
  links.forEach(link => {
    if (link.hash === `#${active?.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

document.querySelectorAll('[data-copy-target]').forEach(button => {
  let reset;
  button.addEventListener('click', async () => {
    const code = document.getElementById(button.dataset.copyTarget);
    if (!code) return;
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied!';
    } catch {
      button.textContent = 'Select code to copy';
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    reset = setTimeout(() => { button.textContent = 'Copy code'; }, 1800);
  });
});
document.querySelectorAll('[data-demo-link]').forEach(link => link.addEventListener('click', event => event.preventDefault()));

// Copy design token values.
document.querySelectorAll('[data-copy-color]').forEach(button => {
  let timer;
  button.addEventListener('click', async () => {
    const value = button.dataset.copyColor;
    const icon = button.querySelector('.token-copy-icon');
    const status = document.getElementById('copy-status');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(value);
      icon.textContent = '✓';
      status.textContent = `Copied ${value}`;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button.querySelector('code'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = `Color ${value} selected. Copy it manually.`;
      icon.textContent = '!';
    }
    timer = setTimeout(() => { icon.textContent = '⧉'; }, 1800);
  });
});
