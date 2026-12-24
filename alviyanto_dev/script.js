document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Menu
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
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
            if (window.scrollY >= sec.offsetTop - 140) {
                current = sec.id;
            }
        });
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // 3. Modal Arsip Sertifikat (Mendukung 1 atau Lebih Gambar) + Zoom
    const certModal = document.getElementById('certModal');
    const certClose = document.getElementById('certModalClose');
    const certTitle = document.getElementById('certModalTitle');
    const certMeta = document.getElementById('certModalMeta');
    const certDesc = document.getElementById('certModalDesc');
    const certImageWrap = document.getElementById('certImageWrap');
    const certPendingBox = document.getElementById('certPendingBox');
    const folderBtns = document.querySelectorAll('.folder-btn');

    folderBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const title = btn.dataset.title || '';
            const meta = btn.dataset.meta || '';
            const desc = btn.dataset.desc || '';
            const status = btn.dataset.status || 'ready';
            const rawImgs = btn.dataset.imgs || btn.dataset.img || '';
            const imgList = rawImgs.split(',').map((s) => s.trim()).filter(Boolean);

            certTitle.textContent = title;
            certMeta.textContent = meta;
            certDesc.textContent = desc;
            certImageWrap.innerHTML = '';

            if (status === 'pending' || imgList.length === 0) {
                certImageWrap.hidden = true;
                certPendingBox.hidden = false;
            } else {
                certImageWrap.hidden = false;
                certPendingBox.hidden = true;

                imgList.forEach((src, idx) => {
                    const item = document.createElement('div');
                    item.className = 'cert-image-item';

                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = imgList.length > 1 ? `Scan ${title} (${idx + 1})` : `Scan ${title}`;
                    img.className = 'cert-image';

                    const zoomBtn = document.createElement('button');
                    zoomBtn.type = 'button';
                    zoomBtn.className = 'btn btn-outline btn-sm';
                    zoomBtn.textContent = imgList.length > 1 ? `Perbesar Berkas ${idx + 1}` : 'Perbesar Gambar';

                    const toggleZoom = () => {
                        const isZoomed = img.classList.toggle('zoomed');
                        zoomBtn.textContent = isZoomed
                            ? (imgList.length > 1 ? `Perkecil Berkas ${idx + 1}` : 'Perkecil Gambar')
                            : (imgList.length > 1 ? `Perbesar Berkas ${idx + 1}` : 'Perbesar Gambar');
                    };

                    zoomBtn.addEventListener('click', toggleZoom);
                    img.addEventListener('click', toggleZoom);

                    item.appendChild(img);
                    item.appendChild(zoomBtn);
                    certImageWrap.appendChild(item);
                });
            }

            if (typeof certModal.showModal === 'function') {
                certModal.showModal();
            } else {
                certModal.setAttribute('open', '');
            }
        });
    });

    const closeCertModal = () => {
        if (typeof certModal.close === 'function') {
            certModal.close();
        } else {
            certModal.removeAttribute('open');
        }
    };

    if (certClose) certClose.addEventListener('click', closeCertModal);

    if (certModal) {
        certModal.addEventListener('click', (e) => {
            const rect = certModal.getBoundingClientRect();
            const inside =
                rect.top <= e.clientY &&
                e.clientY <= rect.bottom &&
                rect.left <= e.clientX &&
                e.clientX <= rect.right;
            if (!inside) closeCertModal();
        });
    }
});
