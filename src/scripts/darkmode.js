document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('darkmode-toggle');

  toggle?.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }
});
