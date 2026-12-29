document.addEventListener('DOMContentLoaded', () => {
  const navbarBurgers = Array.from(document.querySelectorAll('.burger-button'));

  navbarBurgers.forEach(el => {
    el.addEventListener('click', () => {
      const targetId = el.getAttribute('data-target');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;

      el.classList.toggle('opened');
      targetEl.classList.toggle('is-active');

      const expanded = el.getAttribute('aria-expanded') === 'true';
      el.setAttribute('aria-expanded', String(!expanded));
      targetEl.setAttribute('aria-expanded', String(!expanded));
    });
  });
});
