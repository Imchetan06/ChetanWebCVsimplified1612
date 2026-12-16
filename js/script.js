/* The content, links and native disclosures work without JavaScript. */
(() => {
  'use strict';
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const toggle = $('.nav__toggle');
  const menu = $('#nav-menu');
  const header = $('.site-header');

  function setOpen(open, restoreFocus = false) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menu.classList.toggle('is-open', open);
    if (open) $('a', menu).focus({ preventScroll: true });
    else if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false, true);
  });
  function closeOutside({ target }) {
    if (isOpen() && !menu.contains(target) && !toggle.contains(target)) setOpen(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  window.matchMedia('(min-width: 58.01rem)').addEventListener('change', () => setOpen(false));
  toggle.dataset.ready = 'true';

  // Follow native hash navigation, including old bookmarks and browser history.
  function revealTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
    return target;
  }
  function focusTarget(hash) {
    const target = revealTarget(hash);
    if (!target) return;
    const focus = target instanceof HTMLDetailsElement ? $('summary', target) : target;
    if (focus.tabIndex < 0) focus.setAttribute('tabindex', '-1');
    focus.focus({ preventScroll: true });
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    if (isOpen()) setOpen(false);
    focusTarget(link.hash);
  });
  revealTarget(location.hash);
  window.addEventListener('hashchange', () => {
    if (revealTarget(location.hash) instanceof HTMLDetailsElement) focusTarget(location.hash);
  });

  // Read offsets only when layout changes. Subsections inherit the last primary link.
  const items = $$('.nav__link').map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }));
  let active;
  let pending = false;
  let offset;
  let bottom;
  function updateActive() {
    pending = false;
    const y = window.scrollY;
    let current = items[0];
    for (const item of items) {
      if (y + offset >= item.top || y >= bottom) current = item;
    }
    if (active === current) return;
    active?.link.removeAttribute('aria-current');
    current.link.setAttribute('aria-current', 'location');
    active = current;
  }
  function measure() {
    offset = header.offsetHeight + 48;
    bottom = document.documentElement.scrollHeight - window.innerHeight - 3;
    for (const item of items) item.top = item.section.getBoundingClientRect().top + window.scrollY;
    updateActive();
  }
  window.addEventListener('scroll', () => {
    if (!pending) requestAnimationFrame(updateActive);
    pending = true;
  }, { passive: true });
  window.addEventListener('resize', measure);
  document.addEventListener('toggle', measure, true);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  measure();

  const buttons = $$('[data-filter]');
  const cards = $$('#cert-grid [data-category]');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
      cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
      $('#cert-status').textContent = 'Showing ' + cards.filter(card => !card.hidden).length + ' of ' + cards.length + ' additional credentials.';
      measure();
    });
  });
  $('.filters').hidden = false;

  const copy = $('[data-copy]');
  const status = $('.copy-status');
  const email = $('.contact-email a');
  let timer;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Email selected. Use your device’s Copy command.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 5000);
  });
  $('#year').textContent = String(new Date().getFullYear());
})();
