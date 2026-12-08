/* Interaksi asli dari design-reference. */
export default function init() {
(function () {
(function initEventController() {
      const searchInput = document.getElementById('eventSearchInput');
      const clearSearchBtn = document.getElementById('clearSearchBtn');
      const filterBtns = document.querySelectorAll('.filter-btn');
      const eventCards = document.querySelectorAll('.event-card');
      const displayedCount = document.getElementById('displayedCount');
      const noEventsState = document.getElementById('noEventsState');
      const resetSearchBtn = document.getElementById('resetSearchBtn');

      let currentCategory = 'all';
      let searchQuery = '';

      function applyFilterAndSearch() {
        let visibleCount = 0;

        eventCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const title = card.querySelector('.event-title')?.innerText.toLowerCase() || '';
          const desc = card.querySelector('p')?.innerText.toLowerCase() || '';
          const location = card.querySelector('.font-medium')?.innerText.toLowerCase() || '';

          const matchesCategory = (currentCategory === 'all') || (category === currentCategory);
          const matchesSearch = !searchQuery || 
                                title.includes(searchQuery) || 
                                desc.includes(searchQuery) || 
                                location.includes(searchQuery);

          if (matchesCategory && matchesSearch) {
            card.classList.remove('hidden');
            visibleCount++;
          } else {
            card.classList.add('hidden');
          }
        });

        if (displayedCount) displayedCount.textContent = visibleCount;

        if (visibleCount === 0) {
          noEventsState.classList.remove('hidden');
          noEventsState.classList.add('flex');
        } else {
          noEventsState.classList.add('hidden');
          noEventsState.classList.remove('flex');
        }
      }

      // Filter Buttons Click
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => {
            b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
            b.classList.add('bg-surface-container', 'text-on-surface-variant');
          });
          btn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
          btn.classList.remove('bg-surface-container', 'text-on-surface-variant');

          currentCategory = btn.getAttribute('data-filter') || 'all';
          applyFilterAndSearch();
        });
      });

      // Realtime Search Input
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        if (searchQuery.length > 0) {
          clearSearchBtn.classList.remove('hidden');
        } else {
          clearSearchBtn.classList.add('hidden');
        }
        applyFilterAndSearch();
      });

      // Clear Search
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.classList.add('hidden');
        applyFilterAndSearch();
        searchInput.focus();
      });

      // Reset Button on Empty State
      if (resetSearchBtn) {
        resetSearchBtn.addEventListener('click', () => {
          searchInput.value = '';
          searchQuery = '';
          currentCategory = 'all';
          clearSearchBtn.classList.add('hidden');

          filterBtns.forEach(b => {
            b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
            b.classList.add('bg-surface-container', 'text-on-surface-variant');
          });
          const allBtn = document.querySelector('[data-filter="all"]');
          if (allBtn) {
            allBtn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
            allBtn.classList.remove('bg-surface-container', 'text-on-surface-variant');
          }

          applyFilterAndSearch();
        });
      }
    })();
})();
}
