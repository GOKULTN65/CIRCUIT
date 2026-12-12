// Shared behaviour for every Circuit screen
document.addEventListener('DOMContentLoaded', () => {
  // Highlight the current page in the department nav
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.dept-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
  });

  // Search: Enter goes to the Search Results screen with the query
  const form = document.querySelector('.search');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const q = form.querySelector('input').value.trim();
    location.href = 'search-results.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });

  // Keep the active nav item visible when the nav scrolls sideways on phones
  document.querySelector('.dept-nav [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
});
