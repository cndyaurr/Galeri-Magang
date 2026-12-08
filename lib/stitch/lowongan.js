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
(function () {
(function() {
    const modal = document.getElementById('jobDetailModal');
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');
    const tabButtons = document.querySelectorAll('.modal-tab-btn');
    const tabDesc = document.getElementById('tabContentDesc');
    const tabReq = document.getElementById('tabContentReq');
    const tabBen = document.getElementById('tabContentBen');
    const modalTitle = document.getElementById('modalJobTitle');
    const modalDesc = document.getElementById('modalJobDesc');
    const modalBadgeCategory = document.getElementById('modalBadgeCategory');
    const modalIcon = document.getElementById('modalIcon');
    const modalQualTags = document.getElementById('modalQualTags');
    const btnApply = document.getElementById('btnModalApply');
    const btnWa = document.getElementById('btnModalWhatsApp');

    function switchTab(tabKey) {
      tabButtons.forEach(btn => {
        if (btn.getAttribute('data-tab') === tabKey) {
          btn.className = 'modal-tab-btn px-4 py-2 rounded-full font-label-sm text-label-sm bg-primary-container text-on-primary-container shadow-sm transition-all whitespace-nowrap';
        } else {
          btn.className = 'modal-tab-btn px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-all whitespace-nowrap';
        }
      });

      if (tabKey === 'desc') {
        tabDesc.classList.remove('hidden');
        tabReq.classList.add('hidden');
        tabBen.classList.add('hidden');
      } else if (tabKey === 'req') {
        tabDesc.classList.add('hidden');
        tabReq.classList.remove('hidden');
        tabBen.classList.add('hidden');
      } else if (tabKey === 'ben') {
        tabDesc.classList.add('hidden');
        tabReq.classList.add('hidden');
        tabBen.classList.remove('hidden');
      }
    }

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    function openModalForCard(card) {
      const titleEl = card.querySelector('h3');
      const descEl = card.querySelector('p');
      const iconEl = card.querySelector('.material-symbols-outlined');
      const badgeEl = card.querySelector('.rounded-full.bg-primary-fixed\\/50, .rounded-full.bg-surface-container-high, .rounded-full.bg-secondary-fixed\\/50, .rounded-full.bg-tertiary-fixed\\/60');
      const qualPills = card.querySelectorAll('.mb-6 span.rounded-lg');

      if (titleEl && modalTitle) {
        modalTitle.innerText = titleEl.innerText.trim();
        btnApply.setAttribute('href', '/register');
        const cleanTitle = encodeURIComponent(titleEl.innerText.trim());
        btnWa.setAttribute('href', 'https://wa.me/6289673014646?text=Halo%20Tim%20Rekrutmen%20PT%20Equityworld%20Futures,%20saya%20tertarik%20melamar%20posisi%20' + cleanTitle + '.%20Mohon%20informasi%20tahapan%20seleksi%20selanjutnya.');
      }

      if (descEl && modalDesc) {
        modalDesc.innerText = descEl.innerText.trim();
      }

      if (iconEl && modalIcon) {
        modalIcon.innerText = iconEl.innerText.trim();
      }

      if (badgeEl && modalBadgeCategory) {
        modalBadgeCategory.innerHTML = badgeEl.innerHTML;
      }

      if (qualPills.length > 0 && modalQualTags) {
        modalQualTags.innerHTML = '';
        qualPills.forEach(pill => {
          const span = document.createElement('span');
          span.className = 'px-3 py-1.5 rounded-lg bg-surface-container font-label-sm text-label-sm text-on-surface font-medium';
          span.innerText = pill.innerText.trim();
          modalQualTags.appendChild(span);
        });
      }

      switchTab('desc');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('#majorsGrid .major-card').forEach(card => {
      card.addEventListener('click', (e) => {
        openModalForCard(card);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  })();
})();
}
