(() => {
  const body = document.body;
  const viewButtons = document.querySelectorAll('[data-view]');
  const mobileQuery = window.matchMedia('(max-width: 768px)');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  let selectedMode = 'auto';

  // The layout is switched by classes only; the DOM is not rebuilt, so form state remains intact.
  function applyView() {
    if (selectedMode === 'desktop' && mobileQuery.matches) {
      selectedMode = 'auto';
    }
    const useMobile = selectedMode === 'mobile' || (selectedMode === 'auto' && mobileQuery.matches);
    body.classList.toggle('is-mobile', useMobile);
    body.classList.toggle('desktop-preview', selectedMode === 'desktop');
    body.dataset.mode = selectedMode;

    viewButtons.forEach((button) => {
      const active = button.dataset.view === selectedMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedMode = button.dataset.view;
      applyView();
    });
  });
  mobileQuery.addEventListener('change', applyView);
  applyView();

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const opened = mainNav.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(opened));
      menuToggle.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню');
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Открыть меню');
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const name = document.getElementById('visitorName').value.trim();
      const destination = document.getElementById('destination').value;
      formStatus.textContent = `Спасибо, ${name}! Заявка по направлению «${destination}» сформирована в демонстрационном режиме. Данные не отправлялись на сервер.`;
      formStatus.classList.add('is-success');
    });
  }
})();
