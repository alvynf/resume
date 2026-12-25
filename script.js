// 1. Mobile Nav Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// 2. Tab Switcher (Portfolio)
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function switchTab(target) {
    tabBtns.forEach((btn) => {
        const isActive = btn.dataset.tab === target;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((panel) => {
        const isActive = panel.id === `panel-${target}`;
        panel.classList.toggle("active", isActive);
        panel.hidden = !isActive;
    });
}

tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// 3. Teaser Folders -> Scroll ke #portfolio & buka tab
document.querySelectorAll(".teaser-folder").forEach((folder) => {
    folder.addEventListener("click", () => {
        const targetTab = folder.dataset.targetTab;
        switchTab(targetTab);
        document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
    });
});

// 4. Modal Fullscreen Sertifikat
const certModal = document.getElementById("certModal");
const certModalImg = document.getElementById("certModalImg");
const certModalTitle = document.getElementById("certModalTitle");
const certModalMeta = document.getElementById("certModalMeta");
const certModalClose = document.getElementById("certModalClose");

document.querySelectorAll(".cert-card[data-img]").forEach((card) => {
    card.addEventListener("click", () => {
        certModalImg.src = card.dataset.img;
        certModalImg.alt = card.dataset.title || "Scan Sertifikat";
        certModalTitle.textContent = card.dataset.title || "";
        certModalMeta.textContent = card.dataset.meta || "";
        certModal.showModal();
    });
});

certModalClose?.addEventListener("click", () => certModal.close());
certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) certModal.close();
});

// 5. Active Nav Link on Scroll
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
});

// 6. Lenis Smooth Scroll + GSAP ScrollTrigger
if (typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.5
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    gsap.from(".hero-eyebrow, .hero-title, .hero-tagline, .hero-desc, .hero-actions, .find-me", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out"
    });

    gsap.from(".photo-frame", {
        scale: 0.94,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        ease: "power3.out"
    });

    gsap.utils.toArray(".section").forEach((sec) => {
        if (sec.id === "hero") return;
        gsap.from(sec, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
                trigger: sec,
                start: "top 85%",
                once: true
            }
        });
    });
}
