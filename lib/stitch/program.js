/* Interaksi asli dari design-reference. */
export default function init() {
(function () {
// Dynamic client-side category filter & search interaction
  const filterPills = document.querySelectorAll('#filterPills button');
  const searchInput = document.getElementById('majorsSearch');
  const cards = document.querySelectorAll('#majorsGrid .major-card');

  let currentCategory = 'all';
  let searchQuery = '';

  function applyFilters() {
    cards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const textContent = card.innerText.toLowerCase();

      const matchesCat = (currentCategory === 'all' || cardCategory === currentCategory);
      const matchesSearch = textContent.includes(searchQuery);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => {
        p.classList.remove('bg-primary-container', 'text-on-primary-container');
        p.classList.add('bg-surface-container', 'text-on-surface-variant');
      });
      pill.classList.remove('bg-surface-container', 'text-on-surface-variant');
      pill.classList.add('bg-primary-container', 'text-on-primary-container');

      currentCategory = pill.getAttribute('data-category');
      applyFilters();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilters();
  });
})();
}
