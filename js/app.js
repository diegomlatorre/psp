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
});
