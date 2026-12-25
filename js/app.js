// Controlador global de navegacion movil, encabezado inteligente al desplazar y fecha editorial
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const siteHeader = document.querySelector(".site-header");
    const mastheadDate = document.getElementById("mastheadDate");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            if (isOpen && siteHeader) {
                siteHeader.classList.remove("is-hidden");
            }
        });
    }

    if (mastheadDate) {
        const formattedDate = new Intl.DateTimeFormat("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(new Date());
        mastheadDate.textContent = `Actualización diaria · ${formattedDate}`;
    }

    if (siteHeader) {
        let lastScrollY = window.scrollY;
        let isTicking = false;
        const scrollThreshold = 6;

        const updateHeaderVisibility = () => {
            const currentScrollY = Math.max(window.scrollY, 0);
            const delta = currentScrollY - lastScrollY;
            const headerHeight = siteHeader.offsetHeight || 80;
            const isMobileMenuOpen = mainNav ? mainNav.classList.contains("open") : false;

            if (isMobileMenuOpen || currentScrollY <= headerHeight) {
                siteHeader.classList.remove("is-hidden");
                lastScrollY = currentScrollY;
            } else if (Math.abs(delta) >= scrollThreshold) {
                if (delta > 0) {
                    siteHeader.classList.add("is-hidden");
                } else {
                    siteHeader.classList.remove("is-hidden");
                }
                lastScrollY = currentScrollY;
            }

            isTicking = false;
        };

        window.addEventListener("scroll", () => {
            if (!isTicking) {
                window.requestAnimationFrame(updateHeaderVisibility);
                isTicking = true;
            }
        }, { passive: true });

        siteHeader.addEventListener("focusin", () => {
            siteHeader.classList.remove("is-hidden");
        });
    }

    // Carga diferida real para iframes de terceros (evita cookies y JS innecesarios en el primer pintado)
    const deferredIframes = document.querySelectorAll("iframe[data-src]");
    if (deferredIframes.length > 0) {
        const loadIframe = (frame) => {
            const targetSrc = frame.getAttribute("data-src");
            if (targetSrc) {
                frame.setAttribute("src", targetSrc);
                frame.removeAttribute("data-src");
            }
        };

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        loadIframe(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { rootMargin: "250px 0px" });

            deferredIframes.forEach((frame) => observer.observe(frame));
        } else {
            deferredIframes.forEach(loadIframe);
        }
    }

    // Estreno automático de IVE's Rewind 2026: 30 de diciembre de 2026 a las 12:00 a.m. (-05:00)
    const REWIND_RELEASE_AT = new Date("2026-12-30T00:00:00-05:00").getTime();
    const params = new URLSearchParams(window.location.search);
    const isRewindPreviewOverride = params.get("previewRewind") === "1";

    const activateRewindRelease = () => {
        const previewRibbon = document.getElementById("rwPreviewRibbon");
        if (previewRibbon) {
            previewRibbon.hidden = true;
            const robotsMeta = document.querySelector("meta[name='robots']");
            if (robotsMeta) {
                robotsMeta.setAttribute("content", "index, follow");
            }
        }

        const rewindModal = document.getElementById("rewindLaunchModal");
        if (rewindModal) {
            const dismissedKey = "dive_rewind_2026_dismissed";
            if (!isRewindPreviewOverride && sessionStorage.getItem(dismissedKey) === "1") {
                return;
            }
            rewindModal.hidden = false;

            const closeModal = () => {
                rewindModal.hidden = true;
                if (!isRewindPreviewOverride) {
                    sessionStorage.setItem(dismissedKey, "1");
                }
            };

            rewindModal.querySelectorAll("[data-close-rewind]").forEach((el) => {
                el.addEventListener("click", closeModal);
            });

            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && !rewindModal.hidden) {
                    closeModal();
                }
            });
        }
    };

    const countdownEl = document.getElementById("rwCountdownText");
    const updateRewindCountdown = () => {
        const remaining = REWIND_RELEASE_AT - Date.now();
        if (remaining <= 0) {
            activateRewindRelease();
            return false;
        }
        if (countdownEl) {
            const totalSeconds = Math.floor(remaining / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const mins = Math.floor((totalSeconds % 3600) / 60);
            const secs = totalSeconds % 60;
            countdownEl.textContent = `Estreno automático: 30 dic 2026, 12:00 a.m. · Faltan ${days}d ${hours}h ${mins}m ${secs}s`;
        }
        return true;
    };

    if (isRewindPreviewOverride || Date.now() >= REWIND_RELEASE_AT) {
        activateRewindRelease();
    } else {
        updateRewindCountdown();
        const msUntilRelease = REWIND_RELEASE_AT - Date.now();
        if (msUntilRelease > 0 && msUntilRelease < 2147483647) {
            window.setTimeout(activateRewindRelease, msUntilRelease);
        }
        if (countdownEl) {
            const timer = window.setInterval(() => {
                if (!updateRewindCountdown()) {
                    window.clearInterval(timer);
                }
            }, 1000);
        }
    }
});
