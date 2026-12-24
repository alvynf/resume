document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Nav Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const open = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', open);
        });
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Active Nav Highlight on Scroll
    const sections = document.querySelectorAll('main section[id]');
    window.addEventListener('scroll', () => {
        let current = 'hero';
        sections.forEach((sec) => {
            if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
        });
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // 3. Portfolio Tabs + Teaser Folder Shortcuts
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const teaserFolders = document.querySelectorAll('.teaser-folder');

    const activateTab = (tabName) => {
        tabBtns.forEach((btn) => {
            const active = btn.dataset.tab === tabName;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', active);
        });
        tabPanels.forEach((panel) => {
            const active = panel.id === `panel-${tabName}`;
            panel.classList.toggle('active', active);
            panel.hidden = !active;
        });
    };

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    teaserFolders.forEach((folder) => {
        folder.addEventListener('click', () => {
            const target = folder.dataset.targetTab;
            if (target) activateTab(target);
            document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 4. Fullscreen Certificate Modal
    const certModal = document.getElementById('certModal');
    const certClose = document.getElementById('certModalClose');
    const certImg = document.getElementById('certModalImg');
    const certTitle = document.getElementById('certModalTitle');
    const certMeta = document.getElementById('certModalMeta');
    const certCards = document.querySelectorAll('.cert-card[data-status="ready"]');

    certCards.forEach((card) => {
        card.addEventListener('click', () => {
            certImg.src = card.dataset.img || '';
            certImg.alt = card.dataset.title || 'Sertifikat';
            certTitle.textContent = card.dataset.title || '';
            certMeta.textContent = card.dataset.meta || '';
            if (typeof certModal.showModal === 'function') certModal.showModal();
        });
    });

    const closeModal = () => {
        if (typeof certModal.close === 'function') certModal.close();
    };

    if (certClose) certClose.addEventListener('click', closeModal);
    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) closeModal();
        });
    }
});
