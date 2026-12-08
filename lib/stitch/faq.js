/* Interaksi asli dari design-reference. */
export default function init() {
(function () {
(function initFaqPage() {
    const searchInput = document.getElementById('faq-search-input');
    const clearBtn = document.getElementById('faq-search-clear');
    const resetBtn = document.getElementById('faq-reset-btn');
    const categoryTabs = document.querySelectorAll('.category-tab');
    const quickTags = document.querySelectorAll('.quick-tag');
    const faqCards = document.querySelectorAll('.faq-card');
    const noResults = document.getElementById('faq-no-results');

    let currentCategory = 'all';

    // Accordion Toggle
    faqCards.forEach(card => {
      const toggle = card.querySelector('.faq-toggle');
      const content = card.querySelector('.faq-content');
      const icon = toggle.querySelector('.material-symbols-outlined');

      toggle.addEventListener('click', () => {
        const isOpen = !content.classList.contains('hidden');

        // Close other items (clean single accordion or keep open if multi is preferred; here smooth accordion)
        faqCards.forEach(otherCard => {
          if (otherCard !== card) {
            const otherContent = otherCard.querySelector('.faq-content');
            const otherIcon = otherCard.querySelector('.material-symbols-outlined');
            otherContent.classList.add('hidden');
            otherCard.querySelector('.faq-toggle').setAttribute('aria-expanded', 'false');
            if (otherIcon) otherIcon.classList.remove('rotate-180');
          }
        });

        if (isOpen) {
          content.classList.add('hidden');
          toggle.setAttribute('aria-expanded', 'false');
          icon.classList.remove('rotate-180');
        } else {
          content.classList.remove('hidden');
          toggle.setAttribute('aria-expanded', 'true');
          icon.classList.add('rotate-180');
        }
      });
    });

    // Filtering Function
    function filterQuestions() {
      const query = (searchInput.value || '').toLowerCase().trim();
      let visibleCount = 0;

      faqCards.forEach(card => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
        const questionText = card.querySelector('.font-title-md').innerText.toLowerCase();
        const answerText = card.querySelector('.faq-content').innerText.toLowerCase();

        const matchesCategory = (currentCategory === 'all') || categories.includes(currentCategory);
        const matchesQuery = !query || questionText.includes(query) || answerText.includes(query) || keywords.includes(query);

        if (matchesCategory && matchesQuery) {
          card.classList.remove('hidden');
          visibleCount++;
        } else {
          card.classList.add('hidden');
        }
      });

      if (visibleCount === 0) {
        noResults.classList.remove('hidden');
      } else {
        noResults.classList.add('hidden');
      }

      if (query.length > 0) {
        clearBtn.classList.remove('hidden');
        clearBtn.classList.add('flex');
      } else {
        clearBtn.classList.add('hidden');
        clearBtn.classList.remove('flex');
      }
    }

    // Category Tabs Click
    categoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        categoryTabs.forEach(t => {
          t.classList.remove('bg-primary-container', 'text-on-primary-container', 'shadow-sm', 'active');
          t.classList.add('bg-surface-container', 'text-on-surface');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('bg-primary-container', 'text-on-primary-container', 'shadow-sm', 'active');
        tab.classList.remove('bg-surface-container', 'text-on-surface');
        tab.setAttribute('aria-selected', 'true');

        currentCategory = tab.getAttribute('data-category');
        filterQuestions();
      });
    });

    // Search Input Typing
    searchInput.addEventListener('input', filterQuestions);

    // Clear Button
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterQuestions();
      searchInput.focus();
    });

    // Quick Search Tags
    quickTags.forEach(tag => {
      tag.addEventListener('click', () => {
        const keyword = tag.getAttribute('data-keyword');
        searchInput.value = keyword;
        filterQuestions();
      });
    });

    // Reset Button
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentCategory = 'all';
        categoryTabs.forEach(t => {
          if (t.getAttribute('data-category') === 'all') {
            t.click();
          }
        });
        filterQuestions();
      });
    }

    // Auto-open first accordion item for editorial engagement
    const firstCard = faqCards[0];
    if (firstCard) {
      const firstToggle = firstCard.querySelector('.faq-toggle');
      if (firstToggle) firstToggle.click();
    }
  })();
})();
}
