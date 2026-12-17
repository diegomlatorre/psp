// Radio IVE (DiVE FM) - Reproductor embebido oficial de YouTube con fachada ligera (click-to-load)
const iveRadioStations = [
    {
        title: "Renegade (THE SQUAD)",
        subtitle: "Sencillo colaborativo oficial (2026) · PUBG x IVE",
        tag: "Nuevo",
        youtubeId: "Zsxo-9dW_2Y",
        youtubeUrl: "https://www.youtube.com/watch?v=Zsxo-9dW_2Y"
    },
    {
        title: "BANG BANG",
        subtitle: "2nd Studio Album: REVIVE+ (2026) · Daesang MMA 2026",
        tag: "2026",
        youtubeId: "9qkpcLK422o",
        youtubeUrl: "https://www.youtube.com/watch?v=9qkpcLK422o"
    },
    {
        title: "I AM",
        subtitle: "1st Studio Album: I've IVE (2023) · Perfect All-Kill",
        tag: "Hit",
        youtubeId: "6ZUIwj3FgUY",
        youtubeUrl: "https://www.youtube.com/watch?v=6ZUIwj3FgUY"
    },
    {
        title: "LOVE DIVE",
        subtitle: "2nd Single Album (2022) · Song of the Year Grand Slam",
        tag: "Daesang",
        youtubeId: "Y8JFxS1HlDo",
        youtubeUrl: "https://www.youtube.com/watch?v=Y8JFxS1HlDo"
    },
    {
        title: "After LIKE",
        subtitle: "3rd Single Album (2022) · Himno Disco-Pop PAK",
        tag: "PAK",
        youtubeId: "F0B7HDiY-10",
        youtubeUrl: "https://www.youtube.com/watch?v=F0B7HDiY-10"
    },
    {
        title: "ELEVEN",
        subtitle: "1st Single Album (2021) · Sencillo Debut",
        tag: "Debut",
        youtubeId: "--FmExEAsM8",
        youtubeUrl: "https://www.youtube.com/watch?v=--FmExEAsM8"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const playlistEl = document.getElementById("radioPlaylist");
    const embedHostEl = document.getElementById("ytMusicEmbedHost");
    const statusTextEl = document.getElementById("radioStatusText");
    const stationDescEl = document.getElementById("radioStationDesc");
    const ytLinkEl = document.getElementById("radioYtMusicLink");

    if (!playlistEl || !embedHostEl) {
        return;
    }

    const isFileProtocol = window.location.protocol === "file:";
    let activeIndex = 0;

    const mountLiveIframe = (station, autoplay) => {
        const embedUrl = `https://www.youtube-nocookie.com/embed/${station.youtubeId}?rel=0${autoplay ? "&autoplay=1" : ""}`;
        embedHostEl.innerHTML = `
            <div class="news-video-frame radio-yt-embed">
                <iframe
                    id="ytRadioIframe"
                    src="${embedUrl}"
                    title="YouTube: ${station.title} - IVE"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                    loading="lazy">
                </iframe>
            </div>
        `;
    };

    const renderPlayer = (station, autoMountIframe) => {
        const maxResThumb = `https://i.ytimg.com/vi/${station.youtubeId}/hqdefault.jpg`;

        if (isFileProtocol) {
            embedHostEl.innerHTML = `
                <a href="${station.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="news-video-frame news-video-fallback radio-yt-preview" aria-label="Reproducir ${station.title} en YouTube">
                    <img src="${maxResThumb}" alt="${station.title} - IVE" width="480" height="360" loading="lazy" decoding="async">
                    <span class="news-video-play-btn" aria-hidden="true">
                        <svg viewBox="0 0 68 48" width="68" height="48">
                            <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                            <path d="M45 24 27 14v20" fill="#ffffff"></path>
                        </svg>
                    </span>
                    <span class="news-video-badge">Reproducir en YouTube ↗</span>
                </a>
            `;
            return;
        }

        if (autoMountIframe) {
            mountLiveIframe(station, true);
            return;
        }

        // Fachada ligera: evita cargar 800 KB de JS y cookies de YouTube hasta que el usuario pulse Play
        embedHostEl.innerHTML = `
            <button type="button" class="news-video-frame news-video-fallback radio-yt-preview radio-yt-facade-btn" aria-label="Reproducir ${station.title} de IVE en el reproductor de YouTube">
                <img src="${maxResThumb}" alt="Miniatura oficial de ${station.title} - IVE" width="480" height="360" loading="lazy" decoding="async">
                <span class="news-video-play-btn" aria-hidden="true">
                    <svg viewBox="0 0 68 48" width="68" height="48">
                        <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                        <path d="M45 24 27 14v20" fill="#ffffff"></path>
                    </svg>
                </span>
                <span class="news-video-badge">Tocar para reproducir en YouTube</span>
            </button>
        `;

        const facadeBtn = embedHostEl.querySelector(".radio-yt-facade-btn");
        if (facadeBtn) {
            facadeBtn.addEventListener("click", () => {
                mountLiveIframe(station, true);
            });
        }
    };

    const renderStationList = () => {
        playlistEl.innerHTML = "";
        iveRadioStations.forEach((station, idx) => {
            const isActive = idx === activeIndex;
            const li = document.createElement("li");
            li.className = "radio-track-item" + (isActive ? " active" : "");
            li.innerHTML = `
                <button type="button" class="radio-track-btn" data-station-index="${idx}" aria-pressed="${String(isActive)}">
                    <span>
                        <strong>${idx + 1}. ${station.title}</strong>
                        <small>${station.subtitle}</small>
                    </span>
                    <span class="station-tag">${station.tag}</span>
                </button>
            `;
            playlistEl.appendChild(li);
        });
    };

    const selectStation = (index, autoMountIframe) => {
        activeIndex = index;
        const station = iveRadioStations[activeIndex];
        renderPlayer(station, autoMountIframe);

        if (statusTextEl) {
            statusTextEl.textContent = "EN EL AIRE · " + station.title;
        }
        if (stationDescEl) {
            stationDescEl.innerHTML = `<strong>Estación actual:</strong> ${station.title}: ${station.subtitle}.`;
        }
        if (ytLinkEl) {
            ytLinkEl.href = station.youtubeUrl;
        }

        renderStationList();
    };

    playlistEl.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-station-index]");
        if (!btn) {
            return;
        }
        const idx = Number(btn.getAttribute("data-station-index"));
        if (!Number.isNaN(idx)) {
            selectStation(idx, true);
        }
    });

    selectStation(0, false);
});
