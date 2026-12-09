// Motor de estadisticas, rankings Top Global/Corea, discografia, premios y graficos HTML5 Canvas
const topGlobalData = [
    {
        rank: "01",
        title: "LOVE DIVE",
        era: "2nd Single Album (2022)",
        peak: "#15 Billboard Global 200",
        metric: "514M streams",
        pct: 100,
        url: "https://www.youtube.com/watch?v=Y8JFxS1HlDo"
    },
    {
        rank: "02",
        title: "After LIKE",
        era: "3rd Single Album (2022)",
        peak: "#48 Billboard Global 200",
        metric: "494M streams",
        pct: 96,
        url: "https://www.youtube.com/watch?v=F0B7HDiY-10"
    },
    {
        rank: "03",
        title: "I AM",
        era: "I've IVE (2023)",
        peak: "#21 Billboard Global 200",
        metric: "439M streams",
        pct: 85,
        url: "https://www.youtube.com/watch?v=6ZUIwj3FgUY"
    },
    {
        rank: "04",
        title: "ELEVEN",
        era: "1st Single Album (2021)",
        peak: "#68 Billboard Global 200",
        metric: "390M streams",
        pct: 76,
        url: "https://www.youtube.com/watch?v=--FmExEAsM8"
    },
    {
        rank: "05",
        title: "BANG BANG",
        era: "REVIVE+ (2026)",
        peak: "#61 Billboard Global 200",
        metric: "245M+ streams",
        pct: 52,
        url: "https://www.youtube.com/watch?v=9qkpcLK422o"
    },
    {
        rank: "06",
        title: "REBEL HEART",
        era: "IVE EMPATHY (2025)",
        peak: "#97 Billboard Global 200",
        metric: "220M+ streams",
        pct: 46,
        url: "https://www.youtube.com/watch?v=g36q0ZLvygQ"
    }
];

const topKoreaData = [
    {
        rank: "01",
        title: "LOVE DIVE",
        era: "Abril 2022",
        badge: "#1 Anual Circle",
        detail: "4 semanas consecutivas #1 en Circle Digital · Canción #1 de 2022 en Corea",
        pct: 100,
        url: "https://www.youtube.com/watch?v=Y8JFxS1HlDo"
    },
    {
        rank: "02",
        title: "I AM",
        era: "Abril 2023",
        badge: "Perfect All-Kill",
        detail: "#1 en Melon, Genie, Bugs, FLO y Circle Digital · Himno de I've IVE",
        pct: 95,
        url: "https://www.youtube.com/watch?v=6ZUIwj3FgUY"
    },
    {
        rank: "03",
        title: "After LIKE",
        era: "Agosto 2022",
        badge: "Perfect All-Kill",
        detail: "#1 en Circle Digital e iChart · 14 victorias en programas musicales",
        pct: 92,
        url: "https://www.youtube.com/watch?v=F0B7HDiY-10"
    },
    {
        rank: "04",
        title: "BANG BANG",
        era: "Febrero 2026",
        badge: "PAK · MMA Daesang",
        detail: "Perfect All-Kill en 2026 · Ganadora de Best Song of the Year en MMA 2026",
        pct: 89,
        url: "https://www.youtube.com/watch?v=9qkpcLK422o"
    },
    {
        rank: "05",
        title: "REBEL HEART",
        era: "Enero 2025",
        badge: "Perfect All-Kill",
        detail: "#1 Circle Digital y primer PAK femenino de 2025 en Corea del Sur",
        pct: 84,
        url: "https://www.youtube.com/watch?v=g36q0ZLvygQ"
    },
    {
        rank: "06",
        title: "Kitsch",
        era: "Marzo 2023",
        badge: "Perfect All-Kill",
        detail: "Prelanzamiento #1 en todas las plataformas coreanas antes de I've IVE",
        pct: 80,
        url: "https://www.youtube.com/watch?v=pG6iaOMV46I"
    }
];

const iveAlbumsData = [
    {
        year: "2026",
        date: "26 oct 2026",
        title: "Looks Can Kill",
        format: "5th Mini Album (EP)",
        type: "ep",
        tracks: "Looks Can Kill, SNAKESKIN, Mirror Mirror",
        sales: "1.05M+ · Million Seller",
        accent: "#ff2e93",
        cover: "img/album-lkc.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_kabfBrENeS2CViUqcPIk39lIRqzUkeVoo"
    },
    {
        year: "2026",
        date: "23 feb 2026",
        title: "REVIVE+",
        format: "2nd Studio Album",
        type: "studio",
        tracks: "BANG BANG, BLACKHOLE",
        sales: "960K+ · 3x Platinum KMCA",
        accent: "#5ce1e6",
        cover: "img/album-revive.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_lJn7Y-bzvtcivVr1WmPyeoIToMdGWtJ2Y"
    },
    {
        year: "2025",
        date: "25 ago 2025",
        title: "IVE SECRET",
        format: "4th Mini Album (EP)",
        type: "ep",
        tracks: "Sencillo principal de la era Secret",
        sales: "1.10M+ · Million Seller",
        accent: "#b78bfa",
        cover: "img/album-ivesecret.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_k0L2qA76Tx4C9KVY-ImuBgt5MmWYNzcXQ"
    },
    {
        year: "2025",
        date: "3 feb 2025",
        title: "IVE EMPATHY",
        format: "3rd Mini Album (EP)",
        type: "ep",
        tracks: "REBEL HEART, ATTITUDE",
        sales: "1.40M+ · Top Ventas 2025",
        accent: "#ff5cb1",
        cover: "img/album-empathy.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_kkAcLbT1VyAje9QXDTbFswztscTVHh9Ys"
    },
    {
        year: "2024",
        date: "29 abr 2024",
        title: "IVE SWITCH",
        format: "2nd Mini Album (EP)",
        type: "ep",
        tracks: "HEYA, Accendio",
        sales: "1.35M+ · Million Certified",
        accent: "#4e2a84",
        cover: "img/album-switch.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_ncLF-qy6OtfHK3IwEQo64pakaIeTkNE8I"
    },
    {
        year: "2023",
        date: "13 oct 2023",
        title: "I'VE MINE",
        format: "1st Mini Album (EP)",
        type: "ep",
        tracks: "Baddie, Either Way, Off The Record",
        sales: "1.88M+ · Multi-Million KMCA",
        accent: "#2d1b69",
        cover: "img/album-mine.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_keSn2tylmz75X4FpovJ6vTRi75ceL44X0"
    },
    {
        year: "2023",
        date: "10 abr 2023",
        title: "I've IVE",
        format: "1st Studio Album",
        type: "studio",
        tracks: "I AM, Kitsch, Blue Blood",
        sales: "1.71M+ · Álbum del Año MMA",
        accent: "#17102c",
        cover: "img/album-ive.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_klb1BRW7XHYSvBT3uhZy84dW40wgnpegY"
    },
    {
        year: "2022",
        date: "22 ago 2022",
        title: "After LIKE",
        format: "3rd Single Album",
        type: "single",
        tracks: "After LIKE, My Satisfaction",
        sales: "1.77M+ · Million Certified",
        accent: "#19a9b5",
        cover: "img/album-afterlike.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_kMvQzsaVzAsf3PvKgeP6qnjyBfq5zgSBE"
    },
    {
        year: "2022",
        date: "5 abr 2022",
        title: "LOVE DIVE",
        format: "2nd Single Album",
        type: "single",
        tracks: "LOVE DIVE, ROYAL",
        sales: "1.05M+ · Canción del Año",
        accent: "#d61c77",
        cover: "img/album-lovedive.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_n9Gf23ypkJ2x-xlXveQpPNh-tQEOt5psg"
    },
    {
        year: "2021",
        date: "1 dic 2021",
        title: "ELEVEN",
        format: "1st Single Album",
        type: "single",
        tracks: "ELEVEN, Take It",
        sales: "580K+ · 2x Platinum KMCA",
        accent: "#2c2447",
        cover: "img/album-eleven.jpg",
        url: "https://music.youtube.com/playlist?list=OLAK5uy_n6m_7QAmphX7YASDFIZMDyBQiu4QEMwR0"
    }
];

const iveAwardsData = [
    {
        year: "2026",
        period: "2026",
        ceremony: "Melon Music Awards (MMA 2026)",
        award: "Best Song of the Year (Daesang) + 4 premios",
        work: "\"BANG BANG\" (REVIVE+)",
        isDaesang: true
    },
    {
        year: "2026",
        period: "2026",
        ceremony: "MAMA Awards 2026 · Osaka",
        award: "Best Female Group & Best Song Top 10",
        work: "IVE · \"BANG BANG\"",
        isDaesang: false
    },
    {
        year: "2026",
        period: "2026",
        ceremony: "69.º Premios Grammy (Nominación)",
        award: "Nominadas a Best Asian Pop Music Performance",
        work: "\"BANG BANG\"",
        isDaesang: false
    },
    {
        year: "2025",
        period: "2024-2025",
        ceremony: "Korea Grand Music Awards & TMA",
        award: "Grand Song / Sound of the Year (Daesangs)",
        work: "Era IVE SWITCH & IVE EMPATHY",
        isDaesang: true
    },
    {
        year: "2023",
        period: "2022-2023",
        ceremony: "Melon Music Awards (MMA 2023)",
        award: "Album of the Year (Daesang)",
        work: "1st Studio Album \"I've IVE\"",
        isDaesang: true
    },
    {
        year: "2022",
        period: "2022-2023",
        ceremony: "MAMA · MMA · Golden Disc · AAA 2022",
        award: "Grand Slam: 4 Daesangs a Canción del Año + Rookie",
        work: "\"LOVE DIVE\" · \"ELEVEN\"",
        isDaesang: true
    }
];

const eraChartData = [
    { label: "ELEVEN", year: "2021", streams: 390, sales: 580, color: "#7f63d6" },
    { label: "LOVE DIVE", year: "2022", streams: 514, sales: 1050, color: "#ff2e93" },
    { label: "After LIKE", year: "2022", streams: 494, sales: 1770, color: "#5ce1e6" },
    { label: "I've IVE", year: "2023", streams: 439, sales: 1710, color: "#b78bfa" },
    { label: "I'VE MINE", year: "2023", streams: 310, sales: 1880, color: "#68c7ff" },
    { label: "SWITCH", year: "2024", streams: 255, sales: 1350, color: "#9c6bff" },
    { label: "EMPATHY", year: "2025", streams: 230, sales: 1400, color: "#ff66b2" },
    { label: "REVIVE+", year: "2026", streams: 245, sales: 960, color: "#3ee0c5" },
    { label: "LOOKS", year: "2026", streams: 165, sales: 1050, color: "#ff2e93" }
];

const eraMilestones = [
    {
        tag: "2021–2022 · Irrupción",
        title: "Trilogía Debut Récord",
        stat: "1.39B+ streams combinados",
        desc: "Con ELEVEN, LOVE DIVE y After LIKE, IVE se convirtió en el primer grupo en arrasar simultáneamente con premios Rookie y 4 Daesangs en su primer año."
    },
    {
        tag: "2023–2024 · Consolidación",
        title: "Multi-Million Sellers & Gira Mundial",
        stat: "4.9M+ copias en 3 eras",
        desc: "I've IVE, I'VE MINE e IVE SWITCH llevaron al grupo al Tokyo Dome, Lollapalooza y al Daesang de Álbum del Año en los MMA 2023."
    },
    {
        tag: "2025–2026 · Expansión Global",
        title: "Era REVIVE+, Looks Can Kill & THE SQUAD",
        stat: "11 Daesangs & 5.º Aniversario",
        desc: "Dos Perfect All-Kills consecutivos (REBEL HEART y BANG BANG), 5 trofeos en MMA 2026 y salto global con PUBG: THE SQUAD y encore en KSPO DOME."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const topGlobalEl = document.getElementById("topGlobalList");
    const topKoreaEl = document.getElementById("topKoreaList");
    const albumsGridEl = document.getElementById("albumsCardsGrid");
    const tableBodyEl = document.getElementById("discographyTableBody");
    const albumFiltersEl = document.getElementById("albumFilters");
    const awardsGridEl = document.getElementById("awardsGrid");
    const awardFiltersEl = document.getElementById("awardFilters");
    const barCanvas = document.getElementById("streamsBarChart");
    const pieCanvas = document.getElementById("awardsPieChart");
    const eraToggleEl = document.getElementById("eraMetricToggle");
    const eraChartTitleEl = document.getElementById("eraChartTitle");
    const eraChartUnitEl = document.getElementById("eraChartUnit");
    const eraStackEl = document.getElementById("eraMilestonesStack");

    let activeEraMetric = "streams";

    const renderTopCharts = () => {
        if (topGlobalEl) {
            topGlobalEl.innerHTML = topGlobalData.map((item) => `
                <li class="chart-rank-item">
                    <span class="chart-rank-num">${item.rank}</span>
                    <div class="chart-rank-main">
                        <div class="chart-rank-top">
                            <strong>${item.title}</strong>
                            <span class="chart-rank-metric">${item.metric}</span>
                        </div>
                        <div class="chart-rank-sub">
                            <span>${item.peak}</span>
                            <span>${item.era}</span>
                        </div>
                        <div class="chart-bar-track">
                            <span class="chart-bar-fill" style="width: ${item.pct}%;"></span>
                        </div>
                    </div>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="chart-play-link" aria-label="Ver ${item.title} en YouTube">YouTube ↗</a>
                </li>
            `).join("");
        }

        if (topKoreaEl) {
            topKoreaEl.innerHTML = topKoreaData.map((item) => `
                <li class="chart-rank-item">
                    <span class="chart-rank-num chart-rank-num-kr">${item.rank}</span>
                    <div class="chart-rank-main">
                        <div class="chart-rank-top">
                            <strong>${item.title}</strong>
                            <span class="chart-kr-badge">${item.badge}</span>
                        </div>
                        <div class="chart-rank-sub">
                            <span>${item.detail}</span>
                        </div>
                        <div class="chart-bar-track">
                            <span class="chart-bar-fill chart-bar-fill-kr" style="width: ${item.pct}%;"></span>
                        </div>
                    </div>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="chart-play-link" aria-label="Ver ${item.title} en YouTube">YouTube ↗</a>
                </li>
            `).join("");
        }
    };

    const renderAlbums = (filterType) => {
        const filtered = filterType === "all"
            ? iveAlbumsData
            : iveAlbumsData.filter((album) => album.type === filterType);

        if (albumsGridEl) {
            albumsGridEl.innerHTML = filtered.map((album) => `
                <article class="album-card" style="border-top-color: ${album.accent};">
                    <a href="${album.url}" target="_blank" rel="noopener noreferrer" class="album-cover-wrap" aria-label="Escuchar ${album.title} en YouTube">
                        <img src="${album.cover}" alt="Portada oficial del álbum ${album.title} de IVE" loading="lazy" decoding="async">
                        <span class="album-cover-year">${album.year}</span>
                    </a>
                    <div class="album-card-body">
                        <div class="album-card-head">
                            <span class="gq-kicker">${album.format}</span>
                            <span class="album-date">${album.date}</span>
                        </div>
                        <h3>${album.title}</h3>
                        <p class="album-tracks"><strong>Sencillos:</strong> ${album.tracks}</p>
                        <div class="album-card-foot">
                            <span class="album-sales-pill">${album.sales}</span>
                            <a href="${album.url}" target="_blank" rel="noopener noreferrer" class="gq-read-link">YouTube ↗</a>
                        </div>
                    </div>
                </article>
            `).join("");
        }

        if (tableBodyEl) {
            tableBodyEl.innerHTML = filtered.map((album) => `
                <tr>
                    <td>${album.year}</td>
                    <td>
                        <div class="table-album-cell">
                            <img src="${album.cover}" alt="Portada ${album.title}" class="table-album-thumb" loading="lazy" decoding="async">
                            <strong>${album.title}</strong>
                        </div>
                    </td>
                    <td>${album.format}</td>
                    <td>${album.tracks}</td>
                    <td>${album.sales}</td>
                    <td><a href="${album.url}" target="_blank" rel="noopener noreferrer">Escuchar en YouTube ↗</a></td>
                </tr>
            `).join("");
        }
    };

    const renderAwards = (filterKey) => {
        if (!awardsGridEl) {
            return;
        }
        const filtered = iveAwardsData.filter((item) => {
            if (filterKey === "all") {
                return true;
            }
            if (filterKey === "daesang") {
                return item.isDaesang;
            }
            return item.period === filterKey;
        });

        awardsGridEl.innerHTML = filtered.map((item) => `
            <article class="award-card ${item.isDaesang ? "award-card-daesang" : ""}">
                <div class="award-card-top">
                    <span class="award-year">${item.year}</span>
                    ${item.isDaesang ? "<span class=\"award-daesang-pill\">Daesang</span>" : "<span class=\"award-honor-pill\">Hito Oficial</span>"}
                </div>
                <h3>${item.ceremony}</h3>
                <p class="award-title">${item.award}</p>
                <span class="award-work">${item.work}</span>
            </article>
        `).join("");
    };

    const renderEraMilestones = () => {
        if (!eraStackEl) {
            return;
        }
        eraStackEl.innerHTML = eraMilestones.map((m) => `
            <article class="era-milestone-card">
                <span class="gq-kicker gq-kicker-light">${m.tag}</span>
                <h3>${m.title}</h3>
                <strong class="era-milestone-stat">${m.stat}</strong>
                <p>${m.desc}</p>
            </article>
        `).join("");
    };

    const drawBarChart = (canvas, metricKey) => {
        if (!canvas || !canvas.getContext) {
            return;
        }
        const ctx = canvas.getContext("2d");
        const isSales = metricKey === "sales";
        const width = canvas.width;
        const height = canvas.height;
        const padLeft = 58;
        const padRight = 20;
        const padBottom = 56;
        const padTop = 30;
        const chartW = width - padLeft - padRight;
        const chartH = height - padTop - padBottom;
        const maxVal = isSales ? 2000 : 600;
        const steps = isSales ? 4 : 6;
        const unit = isSales ? "K" : "M";

        ctx.clearRect(0, 0, width, height);
        ctx.font = "11px 'Space Mono', monospace";

        for (let i = 0; i <= steps; i += 1) {
            const val = (maxVal / steps) * i;
            const y = padTop + chartH - (val / maxVal) * chartH;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(padLeft, y);
            ctx.lineTo(width - padRight, y);
            ctx.stroke();

            ctx.fillStyle = "#b8afd1";
            ctx.textAlign = "right";
            ctx.fillText(Math.round(val) + unit, padLeft - 10, y + 4);
        }

        const slotW = chartW / eraChartData.length;
        const barW = Math.min(44, slotW * 0.56);

        eraChartData.forEach((item, index) => {
            const value = isSales ? item.sales : item.streams;
            const x = padLeft + index * slotW + (slotW - barW) / 2;
            const barH = (value / maxVal) * chartH;
            const y = padTop + chartH - barH;

            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.roundRect ? ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]) : ctx.rect(x, y, barW, barH);
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.font = "bold 11px 'Space Mono', monospace";
            ctx.fillText(value + unit, x + barW / 2, y - 8);

            ctx.fillStyle = "#e8e2f8";
            ctx.font = "10.5px 'Space Mono', monospace";
            ctx.fillText(item.label, x + barW / 2, height - 30);

            ctx.fillStyle = "#9d93ba";
            ctx.font = "10px 'Space Mono', monospace";
            ctx.fillText(item.year, x + barW / 2, height - 14);
        });
    };

    const drawPieChart = (canvas) => {
        if (!canvas || !canvas.getContext) {
            return;
        }
        const ctx = canvas.getContext("2d");
        const slices = [
            { label: "Programas Musicales", value: 54, color: "#ff2e93" },
            { label: "Daesangs & Galas", value: 24, color: "#5ce1e6" },
            { label: "Certificaciones KMCA", value: 13, color: "#b78bfa" },
            { label: "Hitos Internacionales", value: 9, color: "#17102c" }
        ];

        const total = slices.reduce((sum, item) => sum + item.value, 0);
        const cx = 128;
        const cy = 154;
        const radius = 98;
        let startAngle = -Math.PI / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        slices.forEach((slice) => {
            const sliceAngle = (slice.value / total) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = slice.color;
            ctx.fill();
            startAngle += sliceAngle;
        });

        ctx.beginPath();
        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.fillStyle = "#151221";
        ctx.font = "bold 16px 'Crimson Pro', serif";
        ctx.textAlign = "center";
        ctx.fillText("11", cx, cy - 2);
        ctx.font = "700 10px 'Space Mono', monospace";
        ctx.fillStyle = "#6c6582";
        ctx.fillText("DAESANGS", cx, cy + 14);

        ctx.textAlign = "left";
        ctx.font = "600 12.5px Montserrat, sans-serif";
        slices.forEach((slice, idx) => {
            const ly = 82 + idx * 44;
            ctx.fillStyle = slice.color;
            ctx.fillRect(248, ly - 11, 13, 13);
            ctx.fillStyle = "#151221";
            ctx.fillText(`${slice.label}`, 269, ly);
            ctx.fillStyle = "#6c6582";
            ctx.font = "11px 'Space Mono', monospace";
            ctx.fillText(`${slice.value}% del palmarés`, 269, ly + 15);
            ctx.font = "600 12.5px Montserrat, sans-serif";
        });
    };

    if (albumFiltersEl) {
        albumFiltersEl.addEventListener("click", (event) => {
            const chip = event.target.closest("button[data-album-filter]");
            if (!chip) {
                return;
            }
            albumFiltersEl.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
            chip.classList.add("active");
            renderAlbums(chip.getAttribute("data-album-filter"));
        });
    }

    if (awardFiltersEl) {
        awardFiltersEl.addEventListener("click", (event) => {
            const chip = event.target.closest("button[data-award-filter]");
            if (!chip) {
                return;
            }
            awardFiltersEl.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
            chip.classList.add("active");
            renderAwards(chip.getAttribute("data-award-filter"));
        });
    }

    if (eraToggleEl) {
        eraToggleEl.addEventListener("click", (event) => {
            const btn = event.target.closest("button[data-era-metric]");
            if (!btn) {
                return;
            }
            activeEraMetric = btn.getAttribute("data-era-metric");
            eraToggleEl.querySelectorAll(".era-toggle-btn").forEach((el) => el.classList.remove("active"));
            btn.classList.add("active");

            if (eraChartTitleEl) {
                eraChartTitleEl.textContent = activeEraMetric === "sales"
                    ? "Ventas físicas estimadas por Era (Miles de copias)"
                    : "Reproducciones acumuladas en Spotify por Era (Millones)";
            }
            if (eraChartUnitEl) {
                eraChartUnitEl.textContent = activeEraMetric === "sales"
                    ? "Miles de copias (K)"
                    : "Millones de streams (M)";
            }
            drawBarChart(barCanvas, activeEraMetric);
        });
    }

    renderTopCharts();
    renderAlbums("all");
    renderAwards("all");
    renderEraMilestones();
    drawBarChart(barCanvas, activeEraMetric);
    drawPieChart(pieCanvas);
});
