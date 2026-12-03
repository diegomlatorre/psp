// Radio IVE (DiVE FM) - Estaciones embebidas oficiales de Spotify y enlaces a YouTube Music
const iveRadioStations = [
    {
        title: "Radio Oficial IVE (Top Hits)",
        subtitle: "Mix completo · Era Looks Can Kill & éxitos globales",
        tag: "Radio",
        embedUrl: "https://open.spotify.com/embed/artist/6RHTUrRF63xao58xh9FXYJ?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/artist/6RHTUrRF63xao58xh9FXYJ",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+Looks+Can+Kill",
        height: 352
    },
    {
        title: "I've IVE (Álbum Completo)",
        subtitle: "Studio Album (2023) · I AM, Kitsch, Blue Blood",
        tag: "Álbum",
        embedUrl: "https://open.spotify.com/embed/album/44o1vxlF7j6J82iCZZYqV6?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/album/44o1vxlF7j6J82iCZZYqV6",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+Ive+IVE+album",
        height: 352
    },
    {
        title: "LOVE DIVE",
        subtitle: "Single Album: LOVE DIVE (2022) · Daesang Song of the Year",
        tag: "Track",
        embedUrl: "https://open.spotify.com/embed/track/0Q5VnK2DYzRyfqQRJuUtvi?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/track/0Q5VnK2DYzRyfqQRJuUtvi",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+LOVE+DIVE",
        height: 352
    },
    {
        title: "After LIKE",
        subtitle: "Single Album: After LIKE (2022) · Himno Disco-Pop",
        tag: "Track",
        embedUrl: "https://open.spotify.com/embed/track/2gYj9lubBorOPIVWsTXugG?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/track/2gYj9lubBorOPIVWsTXugG",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+After+LIKE",
        height: 352
    },
    {
        title: "I AM",
        subtitle: "Studio Album: I've IVE (2023) · Tema Insignia",
        tag: "Track",
        embedUrl: "https://open.spotify.com/embed/track/70t7Q6ayG6ZgTYmJWcnkUM?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/track/70t7Q6ayG6ZgTYmJWcnkUM",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+I+AM",
        height: 352
    },
    {
        title: "ELEVEN",
        subtitle: "Single Album: ELEVEN (2021) · Sencillo Debut",
        tag: "Track",
        embedUrl: "https://open.spotify.com/embed/track/7n2FZQsaLb7ZRfRPfEeIvr?utm_source=generator&theme=0",
        spotifyUrl: "https://open.spotify.com/track/7n2FZQsaLb7ZRfRPfEeIvr",
        ytMusicUrl: "https://music.youtube.com/search?q=IVE+ELEVEN",
        height: 352
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const playlistEl = document.getElementById("radioPlaylist");
    const iframeEl = document.getElementById("spotifyRadioIframe");
    const statusTextEl = document.getElementById("radioStatusText");
    const stationDescEl = document.getElementById("radioStationDesc");
    const spotifyLinkEl = document.getElementById("radioSpotifyLink");
    const ytMusicLinkEl = document.getElementById("radioYtMusicLink");

    if (!playlistEl || !iframeEl) {
        return;
    }

    let activeIndex = 0;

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
        iframeEl.src = station.embedUrl;
        iframeEl.height = String(station.height);
        iframeEl.title = "Spotify Embed: " + station.title;

        if (statusTextEl) {
            statusTextEl.textContent = "EN EL AIRE · " + station.title;
        }
        if (stationDescEl) {
            stationDescEl.innerHTML = `<strong>Estación actual:</strong> ${station.title}: ${station.subtitle}.`;
        }
        if (spotifyLinkEl) {
            spotifyLinkEl.href = station.spotifyUrl;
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

    renderStationList();
});
