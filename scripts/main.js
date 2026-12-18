(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-links');
  if (!header || !toggle || !nav) return;
  header.classList.add('js-menu');
  toggle.hidden = false;
  const close = (restoreFocus = false) => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) close();
    else {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') close(true);
  });
  const mobile = window.matchMedia('(max-width: 800px)');
  mobile.addEventListener('change', () => close());
})();
