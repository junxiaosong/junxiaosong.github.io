(() => {
  'use strict';
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const setTheme = theme => {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  };
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('js-homepage-theme') === 'dark' ? 'dark' : 'light'; } catch { /* Storage may be disabled. */ }
  setTheme(savedTheme);
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('js-homepage-theme', next); } catch { /* Theme still works without persistence. */ }
  });

  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let scheduled = false;
  const updateNavigation = () => {
    let active = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= 155) active = section; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12) active = sections[sections.length - 1];
    links.forEach(link => {
      const isActive = link.hash === `#${active.id}`;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(updateNavigation); }
  }, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
