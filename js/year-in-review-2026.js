// Motor compacto y animaciones cinéticas: IVE Rewind 2026 (DiVE Community Portal)
const rwTimelineData = [
    { month: "Ene", tag: "Variedades", title: "Atelier IVE y honor TV", text: "Season's Greetings y premio Female Variety Idol para An Yu-jin." },
    { month: "Feb", tag: "Música", title: "REVIVE+ y 6 solos", text: "Perfect All-Kill de \"BANG BANG\" y 2.º LP con los seis solos de estudio." },
    { month: "Mar", tag: "Música", title: "Racha de \"BLACKHOLE\"", text: "Primera victoria musical en Show Champion (4 de marzo)." },
    { month: "Abr", tag: "Gira", title: "ARCH·IVE y Osaka", text: "Nuevo show web-variety y doble fecha en Kyocera Dome Osaka." },
    { month: "May", tag: "Japón", title: "LUCID DREAM", text: "4.º EP japonés con Apple App Store y portadas de Junji Ito." },
    { month: "Jun", tag: "Gira", title: "Oceanía y Tokyo Dome", text: "Sídney, Melbourne y Auckland rumbo al regreso al Tokyo Dome." },
    { month: "Jul", tag: "Gira", title: "Norteamérica", text: "Arranque en Toronto, Montreal, Newark y Austin." },
    { month: "Ago", tag: "Gira", title: "Costa Oeste", text: "Kia Forum, Oakland Arena, Seattle y Vancouver completan 8 arenas." },
    { month: "Sep", tag: "Gira", title: "Hong Kong y Taipéi", text: "Seis noches agotadas en diez días en el cierre asiático." },
    { month: "Oct", tag: "Música", title: "Looks Can Kill", text: "5.º EP millonario con letras de Rei, Gaeul y Liz (+ Zara Larsson)." },
    { month: "Nov", tag: "Premios", title: "Grammy, MMA y MAMA", text: "Nominación al Grammy 69 y Daesang en Melon Music Awards." },
    { month: "Dic", tag: "Hitos", title: "Renegade y MUFG 2027", text: "Estambul con PUBG, 5.º aniversario y anuncio del Estadio Nacional." }
];

const rwErasData = [
    {
        date: "Feb 2026 · 2.º LP",
        title: "REVIVE+",
        image: "img/reviveera.jpg",
        imageAlt: "IVE en la era REVIVE+",
        text: "12 pistas, \"BANG BANG\" (PAK y nominada al Grammy), \"BLACKHOLE\" y los 6 solos de estudio."
    },
    {
        date: "May 2026 · JP EP",
        title: "LUCID DREAM",
        image: "img/news-ive-billboard-japan-2026.jpg",
        imageAlt: "Visual oficial de LUCID DREAM",
        text: "Top 20 anual de Billboard Japan con \"Fashion\" (Apple App Store) y \"JIGSAW\" (Junji Ito)."
    },
    {
        date: "Oct 2026 · 5.º EP",
        title: "Looks Can Kill",
        image: "img/IVElooks.jpg",
        imageAlt: "IVE en el concepto Girl Hero de Looks Can Kill",
        text: "Más de un millón de copias, audio Dolby Atmos y créditos de Rei, Gaeul y Liz."
    },
    {
        date: "Dic 2026 · PUBG",
        title: "Renegade",
        image: "img/news-renegade-mv-2026.jpg",
        imageAlt: "Videoclip oficial de Renegade",
        text: "Proyecto THE SQUAD con letra de Tablo y debut en vivo en PUBG UNITED Estambul."
    }
];

const rwMembersData = [
    { name: "An Yu-jin", solo: "Solo: \"Force\"", image: "img/yujin-mma2026.jpg", text: "Female Variety Idol, MC del SBS Gayo Daejeon y dupla especial en MBC." },
    { name: "Gaeul", solo: "Solo: \"Odd\"", image: "img/gaeul-mma2026.jpg", text: "Primera letra propia en el Top 50 de NME y campaña festiva con AMI PARIS." },
    { name: "Rei", solo: "Solo: \"In Your Heart\"", image: "img/rei-mma2026.jpg", text: "100+ episodios de Follow REI, letra en \"Looks Can Kill\" y portada en Japón." },
    { name: "Jang Wonyoung", solo: "Solo: \"8\"", image: "img/wonyoung-mma2026.jpg", text: "6.º año como MC en AAA, 5.º en Tokio y seis portadas de DAZED Korea." },
    { name: "Liz", solo: "Solo: \"Unreal\"", image: "img/liz-mma2026.jpg", text: "Best OST en KGMA, letra en \"CRUMBS\" y campaña H&M otoño-invierno 2026." },
    { name: "Leeseo", solo: "Solo: \"Super ICY\"", image: "img/leeseo-mma2026.jpg", text: "Brillo escénico en 21 conciertos y viral en redes junto a Rei y POP MART." }
];

const rwVideosData = [
    { tag: "Feb · REVIVE+", title: "IVE - \"BANG BANG\" MV Oficial", youtubeId: "9qkpcLK422o" },
    { tag: "Feb · NME Top 50", title: "GAEUL - \"Odd\" Performance Video", youtubeId: "3-l7rpY1Fp0" },
    { tag: "May · Japón", title: "IVE - \"LUCID DREAM\" MV Oficial", youtubeId: "trlOTS4nKO4" },
    { tag: "Oct · 5.º EP", title: "IVE - \"Looks Can Kill\" MV Oficial", youtubeId: "rsNhWkC4neE" },
    { tag: "Dic · PUBG", title: "THE SQUAD | \"Renegade\" MV", youtubeId: "Zsxo-9dW_2Y" },
    { tag: "Dic · 5.º Aniv.", title: "HAPPY IVE DAY · 5th Anniversary", youtubeId: "w364KYdm2bg" }
];

document.addEventListener("DOMContentLoaded", () => {
    const isFileProtocol = window.location.protocol === "file:";

    // 1. Render compacto
    const timelineGrid = document.getElementById("rwTimelineGrid");
    if (timelineGrid) {
        timelineGrid.innerHTML = rwTimelineData.map((item, idx) => `
            <article class="rw-month-card" data-rw="pop" style="--delay: ${(idx % 4) * 75}ms;">
                <div class="rw-month-top">
                    <span class="rw-month-num">${String(idx + 1).padStart(2, "0")} · ${item.month}</span>
                    <span class="rw-month-tag">${item.tag}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
            </article>
        `).join("");
    }

    const erasGrid = document.getElementById("rwErasGrid");
    if (erasGrid) {
        erasGrid.innerHTML = rwErasData.map((era, idx) => `
            <article class="rw-era-card" data-rw="${idx % 2 === 0 ? "left" : "right"}" style="--delay: ${idx * 80}ms;">
                <div class="rw-era-thumb">
                    <img src="${era.image}" alt="${era.imageAlt}" loading="lazy" decoding="async">
                </div>
                <div class="rw-era-body">
                    <span class="rw-era-date">${era.date}</span>
                    <h3>${era.title}</h3>
                    <p>${era.text}</p>
                </div>
            </article>
        `).join("");
    }

    const membersGrid = document.getElementById("rwMembersGrid");
    if (membersGrid) {
        membersGrid.innerHTML = rwMembersData.map((member, idx) => `
            <article class="rw-member-card" data-rw="up" style="--delay: ${(idx % 3) * 85}ms;">
                <img src="${member.image}" alt="${member.name} de IVE" loading="lazy" decoding="async">
                <div class="rw-member-info">
                    <h4>${member.name}</h4>
                    <span class="rw-member-solo">${member.solo}</span>
                    <p>${member.text}</p>
                </div>
            </article>
        `).join("");
    }

    const videoGrid = document.getElementById("rwVideoGrid");
    if (videoGrid) {
        videoGrid.innerHTML = rwVideosData.map((video, idx) => {
            const mediaHtml = isFileProtocol
                ? `<a class="rw-video-play" href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${video.title} en YouTube">
                       <img src="https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg" alt="${video.title}" loading="lazy" decoding="async">
                       <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,7,20,0.42);">▶</span>
                   </a>`
                : `<iframe src="https://www.youtube-nocookie.com/embed/${video.youtubeId}" title="${video.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;

            return `
                <article class="rw-video-card" data-rw="pop" style="--delay: ${(idx % 3) * 85}ms;">
                    <div class="rw-video-frame">${mediaHtml}</div>
                    <div class="rw-video-body">
                        <span class="rw-video-tag">${video.tag}</span>
                        <h3>${video.title}</h3>
                    </div>
                </article>
            `;
        }).join("");
    }

    // 2. Conteo animado de KPIs
    const kpiNumbers = Array.from(document.querySelectorAll(".rw-kpi-num[data-count]"));
    const animateCounters = () => {
        kpiNumbers.forEach((el) => {
            const target = Number(el.getAttribute("data-count"));
            const prefix = el.getAttribute("data-prefix") || "";
            const suffix = el.getAttribute("data-suffix") || "";
            const duration = 900;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                const value = Math.round(target * eased);
                el.textContent = `${prefix}${value}${suffix}`;
                if (progress < 1) {
                    requestAnimationFrame(tick);
                }
            };
            requestAnimationFrame(tick);
        });
    };

    // 3. Animaciones de entrada por sección tipo Rewind
    const revealEls = Array.from(document.querySelectorAll("[data-rw]"));
    let observer = null;

    const startRevealObserver = () => {
        if (!("IntersectionObserver" in window)) {
            revealEls.forEach((el) => el.classList.add("is-in"));
            return;
        }
        if (observer) observer.disconnect();
        observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-in");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });

        revealEls.forEach((el) => observer.observe(el));
    };

    startRevealObserver();
    animateCounters();

    // 4. Botón para repetir animaciones de entrada
    const replayBtn = document.getElementById("rwReplayBtn");
    if (replayBtn) {
        replayBtn.addEventListener("click", () => {
            revealEls.forEach((el) => el.classList.remove("is-in"));
            void document.body.offsetHeight;
            startRevealObserver();
            animateCounters();
        });
    }

    // 5. Barra de progreso y capítulo activo al hacer scroll
    const progressBar = document.getElementById("rwProgressBar");
    const pills = Array.from(document.querySelectorAll(".rw-pill[data-section]"));
    const sections = pills.map((p) => document.getElementById(p.getAttribute("data-section"))).filter(Boolean);

    const updateScrollUi = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        if (progressBar) {
            progressBar.style.transform = `scaleX(${pct})`;
        }
        let activeId = sections[0] ? sections[0].id : "";
        sections.forEach((sec) => {
            if (window.scrollY + 220 >= sec.offsetTop) {
                activeId = sec.id;
            }
        });
        pills.forEach((pill) => {
            pill.classList.toggle("active", pill.getAttribute("data-section") === activeId);
        });
    };

    window.addEventListener("scroll", updateScrollUi, { passive: true });
    updateScrollUi();
});
