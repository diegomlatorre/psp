// Radio IVE (DiVE FM) - Reproductor oficial en YouTube Music con accesos de referencia a Spotify y Apple Music
const iveRadioStations = [
    {
        title: "Renegade (THE SQUAD)",
        subtitle: "Sencillo colaborativo oficial (2026) · PUBG x IVE",
        tag: "Nuevo",
        youtubeId: "Zsxo-9dW_2Y",
        ytMusicUrl: "https://music.youtube.com/watch?v=Zsxo-9dW_2Y"
    },
    {
        title: "BANG BANG",
        subtitle: "2nd Studio Album: REVIVE+ (2026) · Daesang MMA 2026",
        tag: "2026",
        youtubeId: "9qkpcLK422o",
        ytMusicUrl: "https://music.youtube.com/watch?v=9qkpcLK422o"
    },
    {
        title: "I AM",
        subtitle: "1st Studio Album: I've IVE (2023) · Perfect All-Kill",
        tag: "Hit",
        youtubeId: "6ZUIwj3FgUY",
        ytMusicUrl: "https://music.youtube.com/watch?v=6ZUIwj3FgUY"
    },
    {
        title: "LOVE DIVE",
        subtitle: "2nd Single Album (2022) · Song of the Year Grand Slam",
        tag: "Daesang",
        youtubeId: "Y8JFxS1HlDo",
        ytMusicUrl: "https://music.youtube.com/watch?v=Y8JFxS1HlDo"
    },
    {
        title: "After LIKE",
        subtitle: "3rd Single Album (2022) · Himno Disco-Pop PAK",
        tag: "PAK",
        youtubeId: "F0B7HDiY-10",
        ytMusicUrl: "https://music.youtube.com/watch?v=F0B7HDiY-10"
    },
    {
        title: "ELEVEN",
        subtitle: "1st Single Album (2021) · Sencillo Debut",
        tag: "Debut",
        youtubeId: "--FmExEAsM8",
        ytMusicUrl: "https://music.youtube.com/watch?v=--FmExEAsM8"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const playlistEl = document.getElementById("radioPlaylist");
    const embedHostEl = document.getElementById("ytMusicEmbedHost");
    const statusTextEl = document.getElementById("radioStatusText");
    const stationDescEl = document.getElementById("radioStationDesc");
    const ytMusicLinkEl = document.getElementById("radioYtMusicLink");

    if (!playlistEl || !embedHostEl) {
        return;
    }

    const isFileProtocol = window.location.protocol === "file:";
    let activeIndex = 0;

    const renderPlayer = (station) => {
        const embedUrl = `https://www.youtube-nocookie.com/embed/${station.youtubeId}?rel=0`;
        const maxResThumb = `https://i.ytimg.com/vi/${station.youtubeId}/maxresdefault.jpg`;
        const fallbackThumb = `https://i.ytimg.com/vi/${station.youtubeId}/hqdefault.jpg`;

        if (isFileProtocol) {
            embedHostEl.innerHTML = `
                <a href="${station.ytMusicUrl}" target="_blank" rel="noopener noreferrer" class="news-video-frame news-video-fallback radio-yt-preview" aria-label="Reproducir ${station.title} en YouTube Music">
                    <img src="${maxResThumb}" alt="${station.title} - IVE" onerror="this.onerror=null;this.src='${fallbackThumb}';">
                    <span class="news-video-play-btn" aria-hidden="true">
                        <svg viewBox="0 0 68 48" width="68" height="48">
                            <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                            <path d="M45 24 27 14v20" fill="#ffffff"></path>
                        </svg>
                    </span>
                    <span class="news-video-badge">Reproducir en YouTube Music ↗</span>
                </a>
            `;
            return;
        }

        embedHostEl.innerHTML = `
            <div class="news-video-frame radio-yt-embed">
                <iframe
                    id="ytMusicRadioIframe"
                    src="${embedUrl}"
                    title="YouTube Music: ${station.title} - IVE"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                    loading="lazy">
                </iframe>
            </div>
        `;
    };

    const renderStationList = () => {
        playlistEl.innerHTML = "";
        iveRadioStations.forEach((station, idx) => {
            const li = document.createElement("li");
            li.className = "radio-track-item" + (idx === activeIndex ? " active" : "");
            li.setAttribute("data-station-index", String(idx));
            li.innerHTML = `
                <div>
                    <strong>${idx + 1}. ${station.title}</strong>
                    <small>${station.subtitle}</small>
                </div>
                <span class="station-tag">${station.tag}</span>
            `;
            playlistEl.appendChild(li);
        });
    };

    const selectStation = (index) => {
        activeIndex = index;
        const station = iveRadioStations[activeIndex];
        renderPlayer(station);

        if (statusTextEl) {
            statusTextEl.textContent = "EN EL AIRE · " + station.title;
        }
        if (stationDescEl) {
            stationDescEl.innerHTML = `<strong>Estación actual:</strong> ${station.title}: ${station.subtitle}.`;
        }
        if (ytMusicLinkEl) {
            ytMusicLinkEl.href = station.ytMusicUrl;
        }

        renderStationList();
    };

    playlistEl.addEventListener("click", (event) => {
        const item = event.target.closest(".radio-track-item");
        if (!item) {
            return;
        }
        const idx = Number(item.getAttribute("data-station-index"));
        if (!Number.isNaN(idx)) {
            selectStation(idx);
        }
    });

    selectStation(0);
});
