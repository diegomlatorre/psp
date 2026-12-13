// Datos y renderizado del sistema editorial de noticias estilo GQ
const diveNewsData = [
    {
        id: "news-renegade-mv-2026",
        title: "IVE y PUBG estrenan el videoclip oficial de \"Renegade\" (THE SQUAD) con letra de Tablo",
        category: "Lanzamientos",
        date: "2 de diciembre de 2026",
        isoDate: "2026-12-02",
        isWeekly: true,
        isFeaturedVideo: true,
        image: "img/news-renegade-mv-2026.jpg",
        imageAlt: "IVE en el videoclip oficial de Renegade para THE SQUAD de PUBG",
        summary: "El sencillo inaugural de THE SQUAD ya está disponible con videoclip oficial, letra coescrita por Tablo de Epik High, mejoras de personajes en el juego y estreno en vivo confirmado en Estambul.",
        content: [
            "El 2 de diciembre de 2026 IVE lanzó oficialmente el sencillo y videoclip de \"Renegade\" en colaboración con PUBG: BATTLEGROUNDS y PUBG MOBILE, inaugurando el proyecto musical estacional \"THE SQUAD\" de Krafton.",
            "La canción presenta un sonido épico inspirado en el campo de batalla con coros potentes y letra coescrita por Tablo de Epik High, centrada en avanzar con confianza y autenticidad frente a las críticas externas.",
            "El lanzamiento llegó acompañado de una listening party en vivo, actualizaciones para los modelos legendarios de las seis integrantes dentro del juego y la confirmación de que IVE interpretará \"Renegade\" por primera vez en vivo el 11 de diciembre durante la ceremonia de apertura de PUBG UNITED 2026 en Estambul."
        ],
        videos: [
            {
                title: "THE SQUAD | IVE - \"Renegade\" MV Oficial",
                youtubeId: "Zsxo-9dW_2Y"
            }
        ],
        source: "Starship Entertainment · Krafton / PUBG · Diciembre 2026"
    },
    {
        id: "news-rei-pubg-time-instagram-2026",
        title: "Rei comparte en Instagram una selfi frente al espejo con estética gamer bajo el mensaje \"PUBG time\"",
        category: "Moda y Redes",
        date: "12 de diciembre de 2026",
        isoDate: "2026-12-12",
        isWeekly: true,
        image: "img/rei-mma2026.jpg",
        imageAlt: "Retrato de Rei de IVE con estilismo oscuro de Top Star News",
        summary: "La integrante de IVE publicó el 12 de diciembre una fotografía con flash frente al espejo luciendo un vestido negro con cuello de encaje blanco y detalles digitales púrpuras en sintonía con la era \"Renegade\".",
        content: [
            "El 12 de diciembre de 2026, Rei actualizó su cuenta oficial de Instagram con una selfi tomada con flash frente al espejo acompañada por el breve texto \"PUBG time\".",
            "Según destacó el portal surcoreano Top Star News, la artista posó con un vestido negro de cuello de encaje blanco, ondas suaves y flequillo, enmarcando la imagen con bordes de encaje púrpura y destellos digitales de estética gamer.",
            "La publicación conecta directamente con la colaboración de IVE junto a PUBG: BATTLEGROUNDS y PUBG MOBILE para el proyecto musical \"THE SQUAD\" y el reciente estreno en vivo de \"Renegade\"."
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/reinyourheart/",
                handle: "@reinyourheart",
                title: "Instagram Oficial · Rei (IVE)",
                caption: "Explora el perfil oficial de Rei para ver su selfi frente al espejo bajo el mensaje \"PUBG time\"."
            }
        ],
        source: "Top Star News · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-yujin-all-black-mirror-selfie-2026",
        title: "An Yu-jin sorprende en Instagram con estilo all-black, gafas de sol y un contraste casual",
        category: "Moda y Redes",
        date: "12 de diciembre de 2026",
        isoDate: "2026-12-12",
        isWeekly: true,
        image: "img/yujin-mma2026.jpg",
        imageAlt: "An Yu-jin de IVE en retrato editorial reciente",
        summary: "La líder de IVE compartió el 12 de diciembre nuevas selfis frente al espejo en Instagram combinando un conjunto all-black y gafas de sol con pantuflas blancas peludas y auriculares con cable.",
        content: [
            "El 12 de diciembre de 2026, An Yu-jin actualizó su cuenta personal de Instagram con una nueva serie de selfis frente al espejo acompañadas únicamente por el divertido mensaje \"oooooooo\".",
            "En las imágenes, la líder de IVE luce un conjunto all-black en capas combinado con gafas de sol de aire sofisticado, contrastado de forma relajada por pantuflas blancas peludas y auriculares con cable.",
            "Medios surcoreanos como News1 y Top Star News destacaron la publicación por el equilibrio entre su porte chic y el tono cercano y cotidiano con el que conecta con DIVE."
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/_yujin_an/",
                handle: "@_yujin_an",
                title: "Instagram Oficial · An Yu-jin (IVE)",
                caption: "Explora el perfil oficial de An Yu-jin para ver sus selfis frente al espejo con estilo all-black y gafas de sol."
            }
        ],
        source: "News1 · Top Star News · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-ive-music-bank-japan-2026-mc",
        title: "IVE lleva su agenda a Tokio para el 2026 Music Bank Global Festival in Japan con Jang Wonyoung como MC",
        category: "Eventos",
        date: "12 de diciembre de 2026",
        isoDate: "2026-12-12",
        isWeekly: true,
        image: "img/wonyoung-mma2026.jpg",
        imageAlt: "Jang Wonyoung de IVE posando en alfombra roja rumbo a su quinto año como MC del festival de fin de año de KBS",
        summary: "Tras su presentación en Estambul, IVE se prepara para subir al escenario del Estadio Nacional de Japón en Tokio el 13 de diciembre, jornada en la que Jang Wonyoung conducirá por quinto año consecutivo.",
        content: [
            "Después de encabezar la apertura de PUBG UNITED 2026 en Estambul, IVE trasladó su agenda internacional a Japón para participar el 13 de diciembre en la segunda jornada del 2026 Music Bank Global Festival in Japan, en el MUFG Stadium (Estadio Nacional de Japón) en Tokio.",
            "Además de presentarse junto a sus compañeras sobre el escenario del festival, Jang Wonyoung compartirá la conducción principal del segundo día junto al actor Kim Jae-won, sumando cinco años consecutivos como presentadora de los festivales musicales de fin de año de KBS desde 2022.",
            "Según reportes de medios surcoreanos como Newsis, iMBC y Chosun Ilbo, el evento se graba los días 12 y 13 de diciembre en Tokio y su transmisión televisiva en Corea del Sur está programada por KBS 2TV para el 29 y 30 de diciembre."
        ],
        source: "Newsis · iMBC · Chosun Ilbo · Top Star News · Diciembre 2026"
    },
    {
        id: "news-ive-billboard-boxscore-2026",
        title: "Billboard sitúa la gira mundial \"SHOW WHAT I AM\" de IVE en el Top 10 de las giras de K-Pop más taquilleras de 2026",
        category: "Premios",
        date: "11 de diciembre de 2026",
        isoDate: "2026-12-11",
        isWeekly: false,
        image: "img/news-ive-billboard-boxscore-2026.jpg",
        imageAlt: "Escena del adelanto oficial de la gira mundial SHOW WHAT I AM de IVE",
        summary: "El listado anual Billboard Boxscore ubicó en el puesto 10 a la segunda gira mundial del grupo, que recaudó 26 millones de dólares y reunió a 183,000 asistentes en 21 conciertos.",
        content: [
            "De acuerdo con el informe anual de Billboard Boxscore difundido en diciembre de 2026, la gira mundial \"SHOW WHAT I AM\" de IVE ocupó el décimo lugar entre los recorridos de K-Pop con mayor recaudación del año.",
            "Durante el periodo de medición comprendido entre el 1 de octubre de 2025 y el 30 de septiembre de 2026, el sexteto acumuló ingresos por 26 millones de dólares y vendió 183,000 entradas a lo largo de 21 espectáculos en Asia, Oceanía, Estados Unidos y Canadá.",
            "Este balance respalda el alcance internacional de IVE en los escenarios antes de sus conciertos encore en Seúl, programados del 29 al 31 de enero de 2027 en el KSPO DOME."
        ],
        videos: [
            {
                title: "IVE takes WORLD TOUR [SHOW WHAT I AM] worldwide! (Oficial)",
                youtubeId: "p1ToEunYTPg"
            }
        ],
        source: "Billboard Boxscore · Soompi · Zapzee · Canal Oficial IVE · Diciembre 2026"
    },
    {
        id: "news-ive-pubg-united-2026-opening",
        title: "IVE encabeza la ceremonia de apertura de PUBG UNITED 2026 en Estambul con el estreno en vivo de \"Renegade\"",
        category: "Eventos",
        date: "11 de diciembre de 2026",
        isoDate: "2026-12-11",
        isWeekly: false,
        image: "img/ivethesquad.jpg",
        imageAlt: "IVE como protagonistas de THE SQUAD en la apertura de PUBG UNITED 2026 en Estambul",
        summary: "El sexteto inauguró el 11 de diciembre las finales mundiales del PGC y PMGC 2026 en el Turkcell Basketball Development Center junto a un espectáculo de 2,026 drones y fuegos artificiales.",
        content: [
            "El 11 de diciembre de 2026, IVE encabezó la ceremonia de apertura de PUBG UNITED 2026 en el Turkcell Basketball Development Center de Estambul, Turquía, marcando el arranque oficial de las finales mundiales conjuntas de PUBG: BATTLEGROUNDS (PGC) y PUBG MOBILE (PMGC).",
            "Como primer artista invitado del proyecto musical estacional \"THE SQUAD\" de Krafton, el grupo presentó por primera vez en vivo su sencillo colaborativo \"Renegade\" dentro de un repertorio de alto impacto que incluyó éxitos como \"Bang Bang\", \"Love Dive\", \"Looks Can Kill\" e \"I AM\".",
            "La jornada inaugural del torneo, que reúne a 16 equipos por disciplina con una bolsa base combinada de 4.5 millones de dólares hasta el 13 de diciembre, estuvo acompañada además por un despliegue visual con 2,026 drones y fuegos artificiales sobre el recinto."
        ],
        source: "Games Press · Krafton · JoongAng Ilbo · ETNews · Insider Gaming · Diciembre 2026"
    },
    {
        id: "news-ive-billboard-revive-best-2026",
        title: "Billboard incluye el segundo álbum de IVE, \"REVIVE+\", entre los 25 mejores discos de K-Pop de 2026",
        category: "Lanzamientos",
        date: "11 de diciembre de 2026",
        isoDate: "2026-12-11",
        isWeekly: false,
        image: "img/album-revive.jpg",
        imageAlt: "Portada oficial del segundo álbum de estudio REVIVE+ de IVE",
        summary: "La publicación estadounidense destacó el 11 de diciembre a \"REVIVE+\" en su listado anual \"The 25 Best K-Pop Albums of 2026: Staff Picks\" por la evolución sonora y narrativa del sexteto.",
        content: [
            "El 11 de diciembre de 2026 (hora local), la revista estadounidense Billboard publicó su selección editorial anual \"The 25 Best K-Pop Albums of 2026: Staff Picks\", incluyendo al segundo álbum de estudio de IVE, \"REVIVE+\", entre los lanzamientos más destacados del año.",
            "Billboard elogió la evolución natural del grupo al ampliar su narrativa característica centrada en la autoconfianza del \"yo\" hacia las conexiones y vínculos compartidos del \"nosotros\", resaltando la cohesión artística del proyecto publicado en febrero de 2026.",
            "La reseña editorial subrayó la energía de apertura con temas como \"BLACKHOLE\" y \"BANG BANG\", seguida por las canciones en solitario de cada integrante, demostrando una amplia versatilidad musical sin perder la identidad propia de IVE."
        ],
        source: "Billboard · Chosun Ilbo · StarNews Korea · BreakNews · Diciembre 2026"
    },
    {
        id: "news-yujin-paris-vlog-instagram-2026",
        title: "An Yu-jin estrena su vlog de París con Lacoste y comparte postales en Instagram",
        category: "Moda y Redes",
        date: "11 de diciembre de 2026",
        isoDate: "2026-12-11",
        isWeekly: false,
        image: "img/news-yujin-lacoste-paris-vlog-2026.jpg",
        imageAlt: "An Yu-jin de IVE en el vlog oficial LACOSTE GIRL in Paris",
        summary: "Tras el lanzamiento de \"[IVE LOG] LACOSTE GIRL in 파리 | 윶 LOG\" en YouTube, la líder de IVE publicó en Instagram fotografías por calles y florerías parisinas con el mensaje \"just after watching my paris vlog\".",
        content: [
            "El 10 de diciembre de 2026, el canal oficial de IVE en YouTube estrenó el episodio \"[IVE LOG] LACOSTE GIRL~(,,﹥﹤,,)♡ in 파리 | 윶 LOG\", que sigue a An Yu-jin durante su visita a París con motivo del desfile de Lacoste.",
            "Al día siguiente, 11 de diciembre, la líder del grupo compartió en su cuenta oficial de Instagram una galería de recuerdos bajo la frase \"just after watching my paris vlog\", posando frente a una florería y en distintos paseos por las calles parisinas.",
            "Medios surcoreanos como Chosun Ilbo, Top Star News y Korea Daily destacaron la frescura de sus estilismos casuales, que combinaron camisetas a rayas, minifalda y cárdigans, sumando elogios entre seguidores dentro y fuera de Corea."
        ],
        videos: [
            {
                title: "[IVE LOG] LACOSTE GIRL~(,,﹥﹤,,)♡ in 파리 | 윶 LOG",
                youtubeId: "WG5SwUGLgwQ"
            }
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/_yujin_an/",
                handle: "@_yujin_an",
                title: "Instagram Oficial · An Yu-jin (IVE)",
                caption: "Explora el perfil oficial de An Yu-jin para ver sus fotografías en las calles y florerías de París tras el estreno de su vlog."
            }
        ],
        source: "Canal Oficial IVE · Chosun Ilbo · Top Star News · Korea Daily · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-ive-istanbul-departure-2026",
        title: "IVE parte desde el Aeropuerto Internacional de Incheon rumbo a Estambul para su debut en vivo en el PMGC 2026",
        category: "Eventos",
        date: "10 de diciembre de 2026",
        isoDate: "2026-12-10",
        isWeekly: false,
        image: "img/news-ive-istanbul-departure-2026.jpg",
        imageAlt: "Las seis integrantes de IVE en su salida desde el Aeropuerto Internacional de Incheon rumbo a Estambul",
        summary: "Las seis integrantes de IVE viajaron la tarde del 10 de diciembre desde la Terminal 2 de Incheon hacia Turquía para encabezar la ceremonia de apertura del 2026 PMGC.",
        content: [
            "La tarde del 10 de diciembre de 2026, An Yu-jin, Gaeul, Rei, Jang Wonyoung, Liz y Leeseo se presentaron en la Terminal 2 del Aeropuerto Internacional de Incheon para abordar su vuelo rumbo a Estambul, Turquía.",
            "Medios surcoreanos como Newsen registraron la partida del sexteto con sus estilismos de invierno antes de cumplir su agenda internacional dentro del festival PUBG UNITED y las finales mundiales del 2026 PUBG MOBILE Global Championship (PMGC).",
            "El grupo tiene previsto encabezar la ceremonia de apertura el 11 de diciembre en Estambul como parte del proyecto musical THE SQUAD, donde interpretarán por primera vez en vivo su tema colaborativo \"Renegade\"."
        ],
        videos: [
            {
                title: "IVE ICN Airport Departure 2026.12.10 (Newsen)",
                youtubeId: "54b43kSZXTs"
            }
        ],
        source: "Newsen · YouTube Newsen · PUBG MOBILE Oficial · Diciembre 2026"
    },
    {
        id: "news-wonyoung-piglet-life4cuts-2026",
        title: "Jang Wonyoung comparte en Instagram selfis junto a Piglet y postales \"Life4Cuts\" en vestido blanco",
        category: "Moda y Redes",
        date: "10 de diciembre de 2026",
        isoDate: "2026-12-10",
        isWeekly: false,
        image: "img/wongyoungwhitedress.jpg",
        imageAlt: "Jang Wonyoung de IVE luciendo un vestido blanco con pedrería plateada y peinado recogido",
        summary: "La integrante de IVE publicó el 10 de diciembre nuevas selfis frente al espejo abrazando un peluche de Piglet y tiras fotográficas en solitario que conquistaron los titulares surcoreanos.",
        content: [
            "El 10 de diciembre de 2026, Jang Wonyoung actualizó su cuenta oficial de Instagram con una nueva serie de fotografías tras bambalinas en las que luce el vestido blanco sin tirantes bordado con pedrería plateada y su clásico peinado recogido.",
            "Junto al breve mensaje \"내 때지\" acompañado de un emoji de nariz de cerdito, la artista posó frente al espejo abrazando un peluche de Piglet de Winnie the Pooh e incluyó tiras fotográficas en solitario estilo \"Life4Cuts\" con poses juguetonas.",
            "Portales surcoreanos como News1, StarNews Korea, FnNews, Top Star News y Seoul Shinmun destacaron la publicación por el contraste entre su elegancia de gala y el encanto cercano de las postales."
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/for_everyoung10/",
                handle: "@for_everyoung10",
                title: "Instagram Oficial · Jang Wonyoung (IVE)",
                caption: "Explora el perfil oficial de Jang Wonyoung para ver sus selfis junto a Piglet y las postales Life4Cuts."
            }
        ],
        source: "News1 · StarNews Korea · FnNews · Top Star News · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-pubg-console-the-squad-ive-2026",
        title: "PUBG: BATTLEGROUNDS estrena en consolas la colaboración \"THE SQUAD\" junto a IVE y modelos mejorados",
        category: "Lanzamientos",
        date: "10 de diciembre de 2026",
        isoDate: "2026-12-10",
        isWeekly: false,
        image: "img/news-pubg-console-the-squad-ive-2026.jpg",
        imageAlt: "Arte promocional oficial de PUBG BATTLEGROUNDS x THE SQUAD con las seis integrantes de IVE",
        summary: "Tras el mantenimiento de la actualización 44.2 del 10 de diciembre, PlayStation 5 y Xbox Series X|S recibieron el evento THE SQUAD con IVE, paquetes especiales y los rostros refinados del grupo.",
        content: [
            "El 10 de diciembre de 2026, Krafton y PUBG: BATTLEGROUNDS habilitaron oficialmente en consolas (PlayStation 5 y Xbox Series X|S) la colaboración \"THE SQUAD\" protagonizada por IVE tras concluir el mantenimiento de la actualización 44.2.",
            "El lanzamiento en consola incorpora las mejoras visuales aplicadas a los modelos de personaje de An Yu-jin, Gaeul, Rei, Jang Wonyoung, Liz y Leeseo, además de escenarios temáticos en Erangel como cafeterías decoradas y áreas inspiradas en \"Renegade\".",
            "Junto con el estreno, los jugadores de consola ya pueden acceder a los Step-Up Packs, eventos de registro desde el 10 de diciembre y fabricación especial de THE SQUAD con ventanas de tienda y canje extendidas hasta enero de 2027."
        ],
        source: "PUBG: BATTLEGROUNDS Oficial · Krafton · Inven Global · Diciembre 2026"
    },
    {
        id: "news-pmgc-2026-istanbul-lineup",
        title: "PUBG MOBILE confirma el cartel completo del PMGC 2026 en Estambul con IVE en la apertura",
        category: "Eventos",
        date: "9 de diciembre de 2026",
        isoDate: "2026-12-09",
        isWeekly: false,
        image: "img/ivethesquad.jpg",
        imageAlt: "Arte promocional de PUBG THE SQUAD x IVE para el escenario de PUBG UNITED 2026",
        summary: "El 9 de diciembre se anunció el programa musical completo de las finales del PMGC 2026 en Estambul, donde IVE abrirá el 11 de diciembre con el estreno en vivo de \"Renegade\" junto a Alan Walker, OneRepublic y Motive.",
        content: [
            "El 9 de diciembre de 2026, PUBG MOBILE dio a conocer desde Estambul el cartel oficial de entretenimiento y las actividades especiales para las finales mundiales del 2026 PUBG MOBILE Global Championship (PMGC), integradas dentro del festival PUBG UNITED.",
            "El torneo se disputará del 11 al 13 de diciembre en el Turkcell Basketball Development Center con 16 equipos compitiendo por un premio de 3 millones de dólares. IVE encabezará la ceremonia de apertura el 11 de diciembre como parte de THE SQUAD para presentar por primera vez en vivo su tema colaborativo \"Renegade\".",
            "La programación musical se completará con Alan Walker el 12 de diciembre en la WOW Party, OneRepublic estrenando en vivo \"LEAN\" el 13 de diciembre y el rapero turco Motive, además de activaciones en la ciudad como un espectáculo de 2,026 drones, un airdrop gigante en la Torre de la Doncella, un convoy en el Bósforo y refugios invernales para gatos callejeros."
        ],
        bodyImages: [
            {
                src: "img/pubgfinals.jpg",
                alt: "Cartel oficial de artistas del 2026 PMGC Grand Finals en Estambul con IVE, Motive, Alan Walker y OneRepublic",
                caption: "Cartel oficial del 2026 PMGC Grand Finals en Estambul: IVE (11 dic), Motive (12 y 13 dic), Alan Walker (12 dic) y OneRepublic (13 dic).",
                afterParagraph: 2
            }
        ],
        source: "Games Press · Inven Global · PUBG MOBILE Oficial · Diciembre 2026"
    },
    {
        id: "news-ive-dive-day-2026-berriz",
        title: "IVE celebra el \"DIVE DAY\" por su quinto aniversario con contenido exclusivo en Berriz y mensajes para sus fans",
        category: "Eventos",
        date: "9 de diciembre de 2026",
        isoDate: "2026-12-09",
        isWeekly: false,
        image: "img/dive-day-2026-group.jpg",
        imageAlt: "Las seis integrantes de IVE posando juntas en la foto especial de Berriz por el DIVE DAY",
        summary: "El 9 de diciembre, fecha que conmemora el nacimiento oficial del fandom DIVE, el grupo publicó fotografías inéditas, clips cortos y saludos especiales en Berriz y sus redes oficiales.",
        content: [
            "El 9 de diciembre de 2026, IVE y Starship Entertainment celebraron una nueva edición del \"DIVE DAY\", la fecha que marca el aniversario del anuncio oficial del nombre de su club de fans, DIVE, en 2021.",
            "Para festejar los cinco años junto a su comunidad global, la plataforma Berriz y los canales oficiales del grupo difundieron imágenes exclusivas, contenido en formato corto, selfis y fotografías tras bambalinas de la transmisión especial por el quinto aniversario.",
            "Yujin, Gaeul, Rei, Wonyoung, Liz y Leeseo también compartieron mensajes dedicados a sus seguidores, cerrando una semana conmemorativa que inició el 1 de diciembre con el especial en vivo y la dinámica \"From IVE to IVE\"."
        ],
        bodyCarousel: {
            title: "Postales oficiales de Happy DIVE Day (12/09)",
            afterParagraph: 2,
            slides: [
                {
                    src: "img/dive-day-2026-yujin.jpg",
                    alt: "Postal oficial de An Yu-jin por el Happy DIVE Day en Berriz",
                    caption: "An Yu-jin · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                },
                {
                    src: "img/dive-day-2026-gaeul.jpg",
                    alt: "Postal oficial de Gaeul por el Happy DIVE Day en Berriz",
                    caption: "Gaeul · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                },
                {
                    src: "img/dive-day-2026-rei.jpg",
                    alt: "Postal oficial de Rei por el Happy DIVE Day en Berriz",
                    caption: "Rei · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                },
                {
                    src: "img/dive-day-2026-wonyoung.jpg",
                    alt: "Postal oficial de Jang Wonyoung por el Happy DIVE Day en Berriz",
                    caption: "Jang Wonyoung · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                },
                {
                    src: "img/dive-day-2026-liz.jpg",
                    alt: "Postal oficial de Liz por el Happy DIVE Day en Berriz",
                    caption: "Liz · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                },
                {
                    src: "img/dive-day-2026-leeseo.jpg",
                    alt: "Postal oficial de Leeseo por el Happy DIVE Day en Berriz",
                    caption: "Leeseo · Postal firmada por el 5.º aniversario de DIVE en Berriz (12/09)."
                }
            ]
        },
        source: "BreakNews · Chosun Ilbo · iMBC · Berriz Oficial · Diciembre 2026",
        socialEmbeds: [
            {
                platform: "berriz",
                url: "https://berriz.in/IVE",
                handle: "IVE · Comunidad Oficial en Berriz",
                title: "Happy DIVE Day · 5.º aniversario en Berriz",
                caption: "Explora en Berriz las fotografías detrás de cámaras, mensajes de las seis integrantes y contenido exclusivo del DIVE DAY.",
                previewImage: "img/dive-day-2026-group.jpg"
            }
        ]
    },
    {
        id: "news-yujin-silver-dress-tiara-2026",
        title: "An Yu-jin cautiva en Instagram con vestido largo de lentejuelas plateadas y tiara",
        category: "Moda y Redes",
        date: "8 de diciembre de 2026",
        isoDate: "2026-12-08",
        isWeekly: false,
        image: "img/anyujintiara.jpg",
        imageAlt: "An Yu-jin de IVE en retrato de gala con estilismo nocturno",
        summary: "La líder de IVE publicó el 8 de diciembre una serie de fotografías en vestido strapless plateado con joyería a juego y tiara decorada con estrellas, sumando elogios en medios surcoreanos.",
        content: [
            "El 8 de diciembre de 2026, An Yu-jin compartió en su cuenta oficial de Instagram una sesión de fotografías en la que luce un vestido largo strapless cubierto de lentejuelas y pedrería plateada.",
            "La líder de IVE acompañó el estilismo con un peinado recogido con mechones sueltos, joyería en tono plata, tacones claros de punta fina y una tiara brillante con detalles de estrellas, sumando emojis de corona y destellos en la publicación.",
            "Medios surcoreanos como Sports Seoul, Top Star News, MyDaily y Kstarfashion destacaron la elegancia de las imágenes, resaltando el porte de gala de la artista en plena temporada de eventos y festivales de fin de año."
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/p/DgrqUqkE_Ps/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
                handle: "@_yujin_an",
                title: "Instagram Oficial · An Yu-jin (IVE)",
                caption: "Consulta la publicación original del vestido plateado con tiara directamente en el perfil oficial de An Yu-jin."
            }
        ],
        source: "Sports Seoul · Top Star News · MyDaily · Kstarfashion · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-wonyoung-aaa-2026-backstage",
        title: "Jang Wonyoung cautiva con fotos tras bambalinas de los AAA 2026 en vestido blanco con pedrería",
        category: "Moda y Redes",
        date: "8 de diciembre de 2026",
        isoDate: "2026-12-08",
        isWeekly: false,
        image: "img/wongyoungwhitedress.jpg",
        imageAlt: "Jang Wonyoung de IVE luciendo un vestido blanco con pedrería y trofeo en los AAA 2026",
        summary: "La integrante de IVE compartió en Instagram imágenes desde el camerino de Kaohsiung tras su sexta conducción consecutiva y su triple corona en los Asia Artist Awards 2026.",
        content: [
            "El 8 de diciembre de 2026, Jang Wonyoung publicó en su cuenta personal de Instagram una serie de fotografías inéditas tomadas tras bambalinas y en el camerino durante los Asia Artist Awards 2026 (AAA 2026) en el Estadio Nacional de Kaohsiung, Taiwán.",
            "En las postales, la artista luce el vestido blanco sin tirantes bordado con pedrería plateada y el peinado recogido que llevó en la primera parte de la gala, desatando elogios en medios surcoreanos como Chosun Ilbo, SPOTV News y Sports Seoul por su porte elegante.",
            "La actualización llega después de que Wonyoung completara su sexto año consecutivo como presentadora principal del evento y obtuviera una triple corona con los premios Asia Celebrity, Muse y el reconocimiento Best Artist para IVE."
        ],
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/p/DgsLzwIESLs/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
                handle: "@for_everyoung10",
                title: "Instagram Oficial · Jang Wonyoung (IVE)",
                caption: "Mira las fotografías tras bambalinas de los AAA 2026 en el perfil oficial de Jang Wonyoung."
            }
        ],
        source: "Chosun Ilbo · SPOTV News · Sports Seoul · Instagram Oficial · Diciembre 2026"
    },
    {
        id: "news-ive-golden-disc-41-lineup",
        title: "IVE confirma su participación en los 41.º Golden Disc Awards en Hanói",
        category: "Premios",
        date: "7 de diciembre de 2026",
        isoDate: "2026-12-07",
        isWeekly: false,
        image: "img/IVElooks.jpg",
        imageAlt: "Las seis integrantes de IVE en atuendos de gala rumbo a los escenarios de premios",
        summary: "La organización HLL anunció el 7 de diciembre la incorporación de IVE al cartel de la 41.ª edición de los premios, que se celebrará los días 9 y 10 de enero de 2027 en Vietnam.",
        content: [
            "El 7 de diciembre de 2026, la organizadora HLL dio a conocer una nueva tanda de artistas confirmados para los 41.º Golden Disc Awards, incluyendo oficialmente a IVE en la programación de la segunda jornada de la ceremonia.",
            "La gala se llevará a cabo el 9 y 10 de enero de 2027 en el escenario especial al aire libre del Vietnam Exposition Center (VEC) en Hanói, con la conducción de Sung Si-kyung y Moon Ga-young, y la presencia de figuras como Jay Park, Soyeon de (G)I-DLE, Hwasa, P1Harmony y HIEUTHUHAI.",
            "Además de su presentación en vivo, IVE llega a esta edición con doble nominación al premio Bonsang tanto en la categoría de Canción Digital como en la de Álbum."
        ],
        source: "Forbes · Korea JoongAng Daily · Maeil Business · Soompi · Diciembre 2026"
    },
    {
        id: "news-ive-aaa-2026-awards",
        title: "IVE gana Best Artist y Jang Wonyoung logra triple corona en los Asia Artist Awards 2026",
        category: "Premios",
        date: "6 de diciembre de 2026",
        isoDate: "2026-12-06",
        isWeekly: false,
        image: "img/news-wonyoung-aaa-2026-triple.jpg",
        imageAlt: "Jang Wonyoung de IVE sosteniendo tres trofeos en los Asia Artist Awards 2026",
        summary: "En la segunda jornada de los AAA 2026 en Kaohsiung, IVE obtuvo el premio Best Artist y Jang Wonyoung sumó AAA Muse y Asia Celebrity mientras cumplía su sexto año consecutivo como MC.",
        content: [
            "El 6 de diciembre de 2026 se celebró la segunda jornada de los Asia Artist Awards 2026 (AAA 2026) en el Estadio Nacional de Kaohsiung, Taiwán, donde IVE y Jang Wonyoung destacaron entre los principales ganadores de la noche.",
            "IVE fue reconocido con el galardón Best Artist en la categoría musical. Jang Wonyoung subió al escenario para recibir el premio en representación del grupo, agradeciendo a DIVE por su apoyo durante la gira mundial de este año y recordando a sus compañeras por los cinco años de trayectoria compartida rumbo a los conciertos encore en Seúl.",
            "En el plano individual, Wonyoung completó una triple corona al recibir los trofeos AAA Muse y Asia Celebrity, además de encabezar la conducción de la gala por sexto año consecutivo junto al actor Ji Chang-wook."
        ],
        videos: [
            {
                title: "[#AAA2026] DAY2 | Alfombra Roja Oficial (ASIA ARTIST AWARDS · STARNEWS)",
                youtubeId: "IikoFYy6ano"
            }
        ],
        source: "Soompi · StarNews Korea · Money Today · Diciembre 2026"
    },
    {
        id: "news-rei-qingdao-absence-2026",
        title: "Medios destacan la ausencia de Rei en el encuentro de firmas de IVE en Qingdao",
        category: "Eventos",
        date: "6 de diciembre de 2026",
        isoDate: "2026-12-06",
        isWeekly: false,
        image: "img/news-rei-qingdao-absence-2026.jpg",
        imageAlt: "Retrato de Rei de IVE publicado por The Korea Herald",
        summary: "The Korea Herald reportó el 6 de diciembre que la integrante japonesa no participó junto a sus cinco compañeras en el evento promocional de Looks Can Kill en China.",
        content: [
            "El 6 de diciembre de 2026, el diario surcoreano The Korea Herald publicó un reporte sobre la ausencia de Rei en el reciente encuentro de firmas de IVE en Qingdao, China, realizado para promocionar su quinto EP \"Looks Can Kill\".",
            "A la actividad promocional asistieron las cinco integrantes surcoreanas del grupo (An Yujin, Gaeul, Jang Wonyoung, Liz y Leeseo), mientras que Starship Entertainment no emitió un comunicado oficial detallando el motivo de la ausencia de la artista japonesa.",
            "El medio señaló que la situación ocurrió en medio de tensiones diplomáticas recientes entre China y Japón, un contexto que también ha afectado agendas promocionales y apariciones de otros artistas multinacionales en la región."
        ],
        source: "The Korea Herald · Diciembre 2026"
    },
    {
        id: "news-yujin-chanel-behind-2026",
        title: "An Yu-jin comparte el detrás de cámaras junto a Chanel Watches y W Korea en \"IVE ON\"",
        category: "Moda y Redes",
        date: "3 de diciembre de 2026",
        isoDate: "2026-12-03",
        isWeekly: false,
        image: "img/news-yujin-chanel-behind-2026.jpg",
        imageAlt: "An Yu-jin en el episodio de IVE ON junto a Chanel Watches",
        summary: "El canal oficial de IVE estrenó el video \"[IVE ON] ANYUJIN X CHANEL WATCH BEHIND\", mostrando a la líder durante su sesión editorial con el reloj Chanel Première.",
        content: [
            "El 3 de diciembre de 2026 el canal oficial de IVE en YouTube publicó el episodio \"[IVE ON] ANYUJIN X CHANEL WATCH BEHIND\", dedicado al detrás de cámaras de la sesión fotográfica de An Yu-jin junto a Chanel Watches y la revista W Korea.",
            "El video sigue a la líder de IVE durante las distintas tomas en estudio luciendo piezas de alta relojería, destacando el clásico modelo Chanel Première y sus cambios de estilismo minimalista.",
            "La publicación se suma a los lanzamientos audiovisuales recientes del canal oficial en la primera semana de diciembre, acompañando las celebraciones del quinto aniversario del grupo."
        ],
        videos: [
            {
                title: "[IVE ON] ANYUJIN X CHANEL WATCH BEHIND",
                youtubeId: "i9BJM2Ny9Jw"
            }
        ],
        source: "Canal Oficial IVE · YouTube · Diciembre 2026"
    },
    {
        id: "news-wonyoung-gimpo-aaa-2026",
        title: "Jang Wonyoung viaja a Kaohsiung junto a su hermana Jang Da-ah para los Asia Artist Awards 2026",
        category: "Eventos",
        date: "5 de diciembre de 2026",
        isoDate: "2026-12-05",
        isWeekly: false,
        image: "img/news-wonyoung-gimpo-aaa-2026.jpg",
        imageAlt: "Jang Wonyoung en su salida desde el Aeropuerto Internacional de Gimpo rumbo a Kaohsiung",
        summary: "La integrante de IVE partió la mañana del 5 de diciembre desde el Aeropuerto Internacional de Gimpo acompañada por su hermana, la actriz Jang Da-ah, rumbo a la gala en Taiwán.",
        content: [
            "La mañana del 5 de diciembre de 2026, Jang Wonyoung partió desde el Aeropuerto Internacional de Gimpo en Seúl con destino a Kaohsiung, Taiwán, para cumplir su agenda en la undécima edición de los Asia Artist Awards (AAA 2026).",
            "La artista realizó el viaje acompañada por su hermana mayor, la actriz Jang Da-ah, captando de inmediato la atención de medios como Chosun, Dispatch, Newsen y Top Star News por su estilo invernal en tono azul marino con detalles de peluche, falda y botas UGG.",
            "Wonyoung encabeza la conducción de la segunda jornada del evento el 6 de diciembre en el Estadio Nacional de Kaohsiung junto al actor Ji Chang-wook, completando su sexto año consecutivo como MC principal de la ceremonia."
        ],
        videos: [
            {
                title: "IVE JANGWONYOUNG 'AAA 2026' GMP Airport Departure (2026.12.05 · Newsen)",
                youtubeId: "fAGzxED-Ca4"
            }
        ],
        source: "Chosun · Dispatch · Newsen · Top Star News · Diciembre 2026"
    },
    {
        id: "news-wonyoung-nyoung-log-dior-2026",
        title: "IVE estrena el vlog \"NYOUNG LOG\" con el detrás de cámaras de Jang Wonyoung junto a Dior en París",
        category: "Moda y Redes",
        date: "4 de diciembre de 2026",
        isoDate: "2026-12-04",
        isWeekly: false,
        image: "img/news-wonyoung-nyoung-log-dior-2026.jpg",
        imageAlt: "Jang Wonyoung en el vlog NYOUNG LOG junto a Dior en París",
        summary: "El canal oficial de IVE en YouTube publicó el 4 de diciembre un diario audiovisual que sigue a la embajadora de Dior durante las pruebas de vestuario y su primer desfile en París.",
        content: [
            "El 4 de diciembre de 2026 el canal oficial de IVE en YouTube lanzó el episodio \"[IVE LOG] DIOR과 함께 장원영한 하루 보내기 | NYOUNG LOG\", centrado en la jornada parisina de Jang Wonyoung como embajadora de Dior.",
            "Las imágenes muestran a la integrante antes de pasar por maquillaje y peinado, bromeando con su equipo de estilismo y preparándose para su primer desfile de la casa francesa junto a pruebas de vestuario y la fiesta posterior.",
            "Medios como Allkpop, Sports Chosun y Xportsnews destacaron la naturalidad de la artista frente a cámara y el contraste entre sus momentos cotidianos tras bambalinas y su presencia en la semana de la moda de París."
        ],
        videos: [
            {
                title: "[IVE LOG] DIOR과 함께 장원영한 하루 보내기 | NYOUNG LOG",
                youtubeId: "qs7dqPI6A9U"
            }
        ],
        source: "Canal Oficial IVE · Allkpop · Sports Chosun · Xportsnews · Diciembre 2026"
    },
    {
        id: "news-leeseo-gaming-instagram-2026",
        title: "Leeseo comparte una selfi con estética gamer en Instagram y conecta con la era \"Renegade\"",
        category: "Moda y Redes",
        date: "4 de diciembre de 2026",
        isoDate: "2026-12-04",
        isWeekly: false,
        image: "img/news-leeseo-gaming-instagram-2026.jpg",
        imageAlt: "Leeseo de IVE posando con diadema gamer frente a monitores en estudio",
        summary: "La integrante menor de IVE publicó el 4 de diciembre una fotografía desde un estudio de videojuegos usando auriculares con micrófono y un mensaje divertido para sus seguidores.",
        content: [
            "El 4 de diciembre de 2026 Leeseo sorprendió a DIVE en su cuenta oficial de Instagram con una publicación ambientada en un estudio de videojuegos, posando frente a múltiples monitores con unos auriculares gamer de gran tamaño.",
            "La artista acompañó la imagen con la expresión breve y juguetona \"Apaah\", despertando comentarios positivos de sus seguidores por su estética relajada y su guiño al universo de PUBG tras el estreno de \"Renegade\" junto a THE SQUAD.",
            "Portales como Top Star News y Kstarfashion resaltaron la publicación en medio de una temporada muy activa para Leeseo y el grupo tras los lanzamientos de \"BANG BANG\", \"REVIVE+\" y su quinto EP \"Looks Can Kill\"."
        ],
        source: "Top Star News · Kstarfashion · Instagram Oficial · Diciembre 2026",
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/p/DghhDd9EsZW/?utm_source=ig_web_copy_link&gwpx=NTc4MTIwNjQ2YQ==",
                handle: "@eeseooes",
                title: "Instagram Oficial · Leeseo (IVE)",
                caption: "Consulta la publicación con estética gamer en el perfil oficial de Leeseo."
            }
        ]
    },
    {
        id: "news-ive-billboard-japan-2026",
        title: "IVE destaca en los rankings anuales 2026 de Billboard Japan y \"LUCID DREAM\" entra al Top 20 de ventas",
        category: "Lanzamientos",
        date: "4 de diciembre de 2026",
        isoDate: "2026-12-04",
        isWeekly: false,
        image: "img/news-ive-billboard-japan-2026.jpg",
        imageAlt: "IVE en el videoclip oficial de LUCID DREAM para su cuarto EP japonés",
        summary: "Billboard Japan publicó el 4 de diciembre sus listas anuales de 2026, ubicando al cuarto EP japonés \"LUCID DREAM\" en el puesto 20 de Top Albums Sales con 280,277 copias vendidas.",
        content: [
            "El 4 de diciembre de 2026 Billboard Japan dio a conocer sus esperados rankings anuales (Year-End Charts) correspondientes al periodo de medición comprendido del 24 de noviembre de 2025 al 22 de noviembre de 2026.",
            "Según reportes de la agencia Yonhap News y las listas oficiales de Billboard Japan, IVE figuró entre los grupos de K-Pop destacados del año en el mercado japonés, alcanzando el puesto 20 en el listado anual Top Albums Sales gracias a las 280,277 copias acumuladas por su cuarto EP japonés, \"LUCID DREAM\".",
            "Este resultado consolida el desempeño constante del sexteto en Japón a lo largo de 2026, luego de que el mismo lanzamiento debutara previamente en el primer lugar semanal tanto de Oricon como de Billboard Japan."
        ],
        videos: [
            {
                title: "IVE 아이브 'LUCID DREAM' MV",
                youtubeId: "trlOTS4nKO4"
            }
        ],
        source: "Billboard Japan · Yonhap News · Sony Music Japan · Diciembre 2026"
    },
    {
        id: "news-wonyoung-aaa-2026-mc",
        title: "Jang Wonyoung confirma su sexto año consecutivo como MC principal de los Asia Artist Awards 2026",
        category: "Premios",
        date: "4 de diciembre de 2026",
        isoDate: "2026-12-04",
        isWeekly: false,
        image: "img/wonyoungaaa2026.jpg",
        imageAlt: "Jang Wonyoung de IVE en ceremonia de premios de 2026",
        summary: "Medios surcoreanos destacaron el 4 de diciembre la participación de Jang Wonyoung como anfitriona de la 11.ª edición de los AAA en Kaohsiung junto al actor Ji Chang-wook.",
        content: [
            "El 4 de diciembre de 2026 medios surcoreanos como Money Today y Star News Korea confirmaron que Jang Wonyoung volverá a encabezar la conducción de los Asia Artist Awards (AAA 2026), consolidando una racha de seis años consecutivos al frente de la ceremonia desde su debut como la MC más joven en 2021.",
            "La undécima edición del evento se celebrará los días 5 y 6 de diciembre en el Estadio Nacional de Kaohsiung, en Taiwán, con transmisión en vivo a través de Disney+. Jang Wonyoung compartirá escenario como presentadora de la segunda jornada del 6 de diciembre junto al actor Ji Chang-wook.",
            "Conocida por su fluidez en coreano, inglés y japonés sobre el escenario internacional, la integrante de IVE reafirma su posición como una de las figuras centrales de la gala anual que reúne a estrellas de la música y la actuación asiática."
        ],
        source: "Money Today · Star News Korea · Diciembre 2026"
    },
    {
        id: "news-gaeul-retro-tv-instagram-2026",
        title: "Gaeul sorprende en Instagram con una creativa selfi en televisor retro y despierta elogios de DIVE",
        category: "Moda y Redes",
        date: "3 de diciembre de 2026",
        isoDate: "2026-12-03",
        isWeekly: false,
        image: "img/gaeul-dic-4.jpg",
        imageAlt: "Gaeul de IVE en retrato editorial reciente",
        summary: "La integrante de IVE publicó el 3 de diciembre una original fotografía reflejada en un televisor CRT vintage acompañada de un divertido mensaje que encantó a sus seguidores.",
        content: [
            "El 3 de diciembre de 2026 Gaeul compartió en su cuenta oficial de Instagram una publicación que captó rápidamente la atención de DIVE y medios de entretenimiento surcoreanos como Top Star News.",
            "En la imagen, la artista apostó por una estética nostálgica al capturar su selfi dentro de la pantalla de un televisor CRT vintage, acompañando el retrato con el mensaje juguetón \"싸우자( •̀∀•́ )\" (\"Peleemos\") y un emoticón expresivo.",
            "La ocurrencia visual y el tono cercano de la publicación generaron una ola de comentarios positivos entre sus seguidores en medio de la intensa agenda decembrina de IVE."
        ],
        source: "Top Star News · Instagram Oficial · Diciembre 2026",
        socialEmbeds: [
            {
                platform: "instagram",
                url: "https://www.instagram.com/fallingin__fall/",
                handle: "@fallingin__fall",
                title: "Instagram Oficial · Gaeul (IVE)",
                caption: "Consulta la publicación de la selfi retro en el perfil oficial de Gaeul."
            }
        ]
    },
    {
        id: "news-ive-qingdao-departure-2026",
        title: "IVE viaja a Qingdao desde el Aeropuerto de Incheon para cumplir su agenda internacional",
        category: "Eventos",
        date: "3 de diciembre de 2026",
        isoDate: "2026-12-03",
        isWeekly: false,
        image: "img/news-ive-qingdao-departure-2026.jpg",
        imageAlt: "Salida de IVE desde el Aeropuerto Internacional de Incheon rumbo a Qingdao (Newsen)",
        summary: "Yujin, Gaeul, Wonyoung, Liz y Leeseo partieron la mañana del 3 de diciembre rumbo a China para participar en compromisos internacionales y un encuentro de firmas con DIVE.",
        content: [
            "La mañana del 3 de diciembre de 2026, integrantes de IVE (Jang Wonyoung, An Yujin, Liz, Gaeul y Leeseo) partieron desde la Terminal 1 del Aeropuerto Internacional de Incheon rumbo a Qingdao, China, para cumplir una nueva parada de su agenda internacional.",
            "Según reportes de medios surcoreanos como Newsen, el viaje responde a compromisos promocionales y un evento de firma de autógrafos con seguidores locales, donde las artistas captaron la atención de la prensa con sus estilos invernales de aeropuerto.",
            "La agenda internacional del grupo continúa especialmente activa en esta primera semana de diciembre, luego de celebrar su quinto aniversario debut, estrenar \"Renegade\" junto a PUBG y prepararse para próximas apariciones de fin de año en Asia y Europa."
        ],
        videos: [
            {
                title: "IVE ICN Airport Departure (2026.12.03 · Newsen)",
                youtubeId: "8CpH3-ojVMg"
            }
        ],
        source: "Newsen · Agenda Internacional IVE · Diciembre 2026"
    },
    {
        id: "news-wonyoung-ugg-holiday-2026",
        title: "Jang Wonyoung cautiva en el evento festivo de UGG en Seúl y es tendencia con su moño alto",
        category: "Moda y Redes",
        date: "2 de diciembre de 2026",
        isoDate: "2026-12-02",
        isWeekly: false,
        image: "img/news-wonyoung-ugg-holiday-2026.jpg",
        imageAlt: "Jang Wonyoung en el photocall del evento festivo de UGG en Dosan",
        summary: "La embajadora Asia-Pacífico de UGG brilló el 1 de diciembre en la tienda insignia de Dosan y volvió a viralizarse en redes al compartir sus retratos invernales de cuello alto.",
        content: [
            "El 1 de diciembre de 2026, Jang Wonyoung asistió al photocall del evento festivo de UGG celebrado en la tienda insignia de Dosan en Sinsa-dong, Gangnam, en su rol oficial como embajadora Asia-Pacífico de la marca.",
            "Para la ocasión lució un cárdigan tejido sobre un suéter blanco de cuello alto, minifalda beige, bufanda de rombos y botas altas de UGG con lazos, además de posar con su característico gesto de orejas de conejo ante la prensa.",
            "Al día siguiente, la artista publicó en sus redes sociales fotografías adicionales luciendo el suéter blanco de cuello alto y un recogido alto voluminoso, desatando elogios en medios como Chosun y comunidades en línea por su estética invernal."
        ],
        videos: [
            {
                title: "JANG WONYOUNG en el UGG Photocall (2026.12.01 · Newsen)",
                youtubeId: "ldL-qLSQ1DU"
            }
        ],
        source: "Chosun · Maeil Business · Koreaboo · Newsen · Diciembre 2026"
    },
    {
        id: "news-ive-5th-anniversary-kspo-encore",
        title: "IVE celebra su 5.º aniversario con transmisión especial y confirma encore \"SHOW WHAT I AM\" en el KSPO DOME",
        category: "Eventos",
        date: "1 de diciembre de 2026",
        isoDate: "2026-12-01",
        isWeekly: false,
        image: "img/news-ive-5th-anniversary-2026.jpg",
        imageAlt: "Las seis integrantes de IVE celebrando su quinto aniversario debut",
        summary: "El grupo conmemoró cinco años desde ELEVEN con el especial en Berriz y YouTube, anunció contenido rumbo al DIVE Day del 9 de diciembre y confirmó conciertos encore en Seúl para enero de 2027.",
        content: [
            "El 1 de diciembre de 2026 IVE celebró oficialmente el quinto aniversario de su debut con \"ELEVEN\" reuniendo a Yujin, Gaeul, Rei, Wonyoung, Liz y Leeseo en la transmisión especial \"IVE 5TH ANNIVERSARY\" a través de Berriz y su canal oficial de YouTube.",
            "Durante la celebración las integrantes repasaron los hitos de 2026 en segmentos como \"IVE 2026 Activity Capture\", \"IVE 5 Encounter IVE\" y la lectura de cartas anónimas \"From IVE to IVE\", agradeciendo el respaldo constante del fandom DIVE.",
            "Starship Entertainment anunció además sorpresas exclusivas hasta el DIVE Day del 9 de diciembre y confirmó que la gira mundial \"SHOW WHAT I AM\" tendrá conciertos encore en el KSPO DOME de Seúl del 29 al 31 de enero de 2027."
        ],
        videos: [
            {
                title: "HAPPY IVE DAY · IVE Debut 5th Anniversary (Oficial)",
                youtubeId: "w364KYdm2bg"
            }
        ],
        source: "Starship Entertainment · SBS / Chosun · Diciembre 2026"
    },
    {
        id: "news-dive-into-minive-hk",
        title: "Anuncian la tienda pop-up \"DIVE INTO MINIVE\" en Hong Kong para celebrar diciembre con DIVE",
        category: "Eventos",
        date: "30 de noviembre de 2026",
        isoDate: "2026-11-30",
        isWeekly: false,
        image: "img/news-dive-into-minive-hk.jpg",
        imageAlt: "Cartel promocional de la tienda pop-up DIVE INTO MINIVE en Hong Kong",
        summary: "La experiencia oficial protagonizada por los personajes MINIVE abrirá sus puertas en Hopewell Mall del 4 al 20 de diciembre de 2026 con mercancía exclusiva.",
        content: [
            "Como parte de la agenda internacional de cierre de año y las celebraciones del quinto aniversario de IVE, se anunció la llegada de la tienda pop-up oficial \"DIVE INTO MINIVE\" a Hong Kong.",
            "El espacio temático estará abierto al público en Hopewell Mall del 4 al 20 de diciembre de 2026, ofreciendo zonas fotográficas y colección oficial inspirada en los personajes representativos de las seis integrantes.",
            "La iniciativa refuerza la presencia internacional del grupo en Asia mientras los seguidores se preparan para el DIVE Day del 9 de diciembre y los conciertos encore de enero en Seúl."
        ],
        source: "Agenda Internacional IVE · Noviembre 2026"
    },
    {
        id: "news-rei-tiktok-launch",
        title: "Rei inaugura su cuenta personal oficial de TikTok (@reinyourheart) y enciende las redes",
        category: "Moda y Redes",
        date: "28 de noviembre de 2026",
        isoDate: "2026-11-28",
        isWeekly: false,
        image: "img/news-rei-tiktok.jpg",
        imageAlt: "Rei de IVE celebrando el lanzamiento de su cuenta personal de TikTok",
        summary: "La integrante de IVE estrenó su perfil individual en TikTok con videos de bienvenida y tendencias creativas que acumularon rápidamente miles de interacciones de DIVE.",
        content: [
            "El 28 de noviembre de 2026 Rei sorprendió a sus seguidores al abrir oficialmente su cuenta personal de TikTok bajo el usuario @reinyourheart, ampliando su cercanía directa con el público internacional.",
            "Desde sus primeras publicaciones de bienvenida, la rapera y vocalista de IVE destacó por su estilo visual distintivo, humor espontáneo y afinidad con las tendencias virales de la plataforma.",
            "El lanzamiento llegó justo en la antesala de las celebraciones por el quinto aniversario del grupo, sumando un nuevo espacio para compartir detrás de cámaras y retos de baile con DIVE."
        ],
        source: "TikTok Oficial @reinyourheart · KFriday · Noviembre 2026"
    },
    {
        id: "news-ive-5th-anniversary-berriz",
        title: "IVE anuncia transmisión especial en Berriz y evento DIVE BEST PICK por su 5.º aniversario",
        category: "Eventos",
        date: "27 de noviembre de 2026",
        isoDate: "2026-11-27",
        isWeekly: false,
        image: "img/ive-5th-anniversary-berriez.jpg",
        imageAlt: "IVE celebrando junto a DIVE de cara a su quinto aniversario debut",
        summary: "Starship Entertainment confirmó una transmisión en vivo el 1 de diciembre a las 6:00 PM KST en Berriz, acompañada de una dinámica interactiva para el fandom.",
        content: [
            "Con motivo del quinto aniversario desde su debut el 1 de diciembre de 2021, IVE y Starship Entertainment anunciaron una celebración especial dirigida a la comunidad global de DIVE a través de la plataforma Berriz.",
            "La transmisión en vivo oficial fue programada para el 1 de diciembre de 2026 a las 6:00 PM KST y reunirá a las seis integrantes para repasar los hitos más importantes de su trayectoria durante estos cinco años.",
            "Como antesala del festejo, la agencia habilitó el evento previo \"DIVE BEST PICK\", una dinámica en la que los seguidores pueden participar prediciendo los momentos favoritos elegidos por Yujin, Gaeul, Rei, Wonyoung, Liz y Leeseo."
        ],
        source: "Starship Entertainment · Berriz · Noviembre 2026"
    },
    {
        id: "news-krafton-the-squad-renegade",
        title: "Krafton oficializa \"THE SQUAD\" con IVE y confirma el estreno de \"Renegade\" para el 2 de diciembre",
        category: "Lanzamientos",
        date: "26 de noviembre de 2026",
        isoDate: "2026-11-26",
        isWeekly: false,
        image: "img/news-krafton-the-squad-renegade.jpg",
        imageAlt: "Arte promocional oficial de PUBG THE SQUAD x IVE para Renegade",
        summary: "La compañía anunció el calendario completo del proyecto musical entre PUBG: BATTLEGROUNDS y PUBG MOBILE, incluyendo un evento pop-up en PUBG Seongsu.",
        content: [
            "Krafton presentó oficialmente \"THE SQUAD\", un proyecto musical estacional diseñado para conectar PUBG: BATTLEGROUNDS y PUBG MOBILE rumbo al décimo aniversario de la franquicia, nombrando a IVE como el primer artista protagonista de la iniciativa.",
            "El tema principal \"Renegade\", compuesto de manera original para reflejar la atmósfera de supervivencia del juego, se estrenará junto con su videoclip oficial el 2 de diciembre de 2026, acompañado de una tienda pop-up y una listening party en PUBG Seongsu, en Seúl.",
            "Además del lanzamiento musical, Krafton confirmó el despliegue escalonado de contenido y objetos colaborativos dentro del juego: la versión de PC recibirá la actualización el 2 de diciembre, PUBG MOBILE el 7 de diciembre y consolas el 10 de diciembre."
        ],
        source: "Krafton / KR Newsroom · Inven Global · Noviembre 2026"
    },
    {
        id: "news-pubg-mobile-ive",
        title: "PUBG MOBILE x IVE: nuevo teaser de canción colaborativa y versión especial de \"LOVE DIVE\"",
        category: "Lanzamientos",
        date: "25 de noviembre de 2026",
        isoDate: "2026-11-25",
        isWeekly: false,
        image: "img/letsdive.jpg",
        imageAlt: "Colaboración especial de PUBG MOBILE x IVE",
        summary: "IVE se une a PUBG MOBILE con el adelanto de \"Renegade\" bajo el seudónimo THE SQUAD y una recreación especial de \"LOVE DIVE\" pensada para la comunidad gamer y DIVE.",
        content: [
            "PUBG MOBILE e IVE sorprendieron a los seguidores del K-Pop y de los videojuegos con una colaboración especial que incluye el teaser oficial de una canción colaborativa diseñada exclusivamente para el universo del juego. La canción se titula \"Renegade\" y estará bajo el seudónimo de THE SQUAD.",
            "Además del nuevo adelanto musical, la campaña presentó una recreación especial de \"LOVE DIVE\" adaptada para PUBG MOBILE, fusionando la energía visual del battle royale con el estilo emblemático del grupo.",
            "A continuación puedes reproducir directamente los dos videos oficiales de la colaboración en YouTube."
        ],
        videos: [
            {
                title: "Teaser oficial · Canción colaborativa PUBG MOBILE x IVE",
                youtubeId: "Dz60dmyxnCU"
            },
            {
                title: "LOVE DIVE · Versión especial para PUBG MOBILE",
                youtubeId: "4lA9n7ejDi4"
            }
        ],
        source: "PUBG MOBILE x IVE · YouTube Oficial"
    },
    {
        id: "news-pubg-istanbul",
        title: "Expectativa internacional por la posible aparición de IVE en el PUBG Global Championship 2026",
        category: "Eventos",
        date: "24 de noviembre de 2026",
        isoDate: "2026-11-24",
        isWeekly: false,
        image: "img/rei.webp",
        imageAlt: "Rei de IVE en aparición de evento internacional",
        summary: "Circulan reportes sobre una posible presentación de apertura en Estambul en diciembre, a la espera de confirmación oficial de Starship Entertainment.",
        content: [
            "Durante esta semana tomaron fuerza los reportes sobre una eventual participación de IVE en la ceremonia de apertura de las finales del PUBG Global Championship (PUBG United 2026), previstas para mediados de diciembre en Estambul, Turquía.",
            "Aunque Starship Entertainment aún no ha publicado un comunicado confirmando la agenda, la posibilidad despertó gran entusiasmo entre DIVEs de Europa, Medio Oriente y Latinoamérica por tratarse de un escenario global de esports con millones de espectadores en línea.",
            "En DiVE Community Portal actualizaremos esta nota tan pronto la agencia confirme el calendario oficial de cierre de año."
        ],
        source: "Agenda Internacional K-Pop · Noviembre 2026"
    },
    {
        id: "news-wonyoung-backstage",
        title: "Las fotos tras bambalinas de Wonyoung y IVE tras los MAMA se vuelven tendencia en Instagram",
        category: "Moda y Redes",
        date: "22 de noviembre de 2026",
        isoDate: "2026-11-22",
        isWeekly: false,
        image: "img/ive-gala.jpg",
        imageAlt: "IVE en sesión de gala y backstage de los premios 2026",
        summary: "Tras la ceremonia en Osaka, los retratos del grupo y los atuendos marfil de corsé compartidos en Instagram acumularon cientos de miles de reacciones.",
        content: [
            "Horas después de concluir la gala de los MAMA Awards 2026, las cuentas oficiales y el perfil de Jang Wonyoung en Instagram publicaron una serie de fotografías tras bambalinas que rápidamente se posicionaron en tendencias globales.",
            "Los vestuarios en tono marfil con detalles de corsetería y los atuendos de gala en negro y café oscuro recibieron elogios por reflejar la estética de alta moda que IVE viene consolidando desde su era Looks Can Kill.",
            "Los seguidores también destacaron la complicidad entre Rei, Gaeul, Wonyoung, Yujin, Leeseo y Liz al posar juntas con los dos galardones obtenidos en Japón."
        ],
        source: "Redes oficiales @ivestarship · Noviembre 2026"
    },
    {
        id: "news-mama-2026",
        title: "IVE brilla en los MAMA Awards 2026 con doble trofeo y un medley cinematográfico",
        category: "Premios",
        date: "21 de noviembre de 2026",
        isoDate: "2026-11-21",
        isWeekly: false,
        image: "img/ive-mama-awards.jpg",
        imageAlt: "IVE sosteniendo sus trofeos en los MAMA Awards 2026",
        summary: "En el Kyocera Dome de Osaka, IVE ganó Best Female Group y Best Song Top 10 por \"BANG BANG\", además de presentar \"SNAKESKIN\" y \"BLACKHOLE\".",
        content: [
            "IVE protagonizó uno de los momentos más comentados de los MAMA Awards 2026 celebrados en el Kyocera Dome Osaka, en Japón. Las seis integrantes se llevaron a casa dos reconocimientos principales: Best Female Group y Best Song Top 10 gracias a su éxito \"BANG BANG\".",
            "Sobre el escenario principal presentaron una producción cinematográfica que abrió con \"SNAKESKIN\", pista de su quinto EP Looks Can Kill, continuó con \"BLACKHOLE\" de su segundo álbum REVIVE+ y cerró con una versión especial de \"BANG BANG\" que encendió al público del estadio.",
            "Al recibir los premios, An Yu-jin y las demás integrantes agradecieron el apoyo constante de DIVE durante un año marcado por lanzamientos consecutivos y escenarios internacionales."
        ],
        source: "Cobertura MAMA Awards 2026 · Osaka"
    },
    {
        id: "news-ive-grammy-69-nomination",
        title: "Histórico: IVE logra nominación a los 69.º Premios Grammy por \"BANG BANG\"",
        category: "Premios",
        date: "16 de noviembre de 2026",
        isoDate: "2026-11-16",
        isWeekly: false,
        image: "img/news-ive-grammy-bangbang.jpg",
        imageAlt: "Escena oficial del videoclip BANG BANG de IVE nominado a los 69.º Premios Grammy",
        summary: "La Academia de la Grabación nominó a IVE en la nueva categoría Best Asian Pop Music Performance rumbo a la gala del 7 de febrero de 2027 en Los Ángeles.",
        content: [
            "El 16 de noviembre de 2026 la Academia de la Grabación dio a conocer los nominados oficiales a la 69.ª edición de los Premios Grammy, destacando el nombre de IVE con su éxito \"BANG BANG\" en la recién inaugurada categoría Best Asian Pop Music Performance.",
            "El reconocimiento corona un año sobresaliente para el segundo álbum de estudio REVIVE+, después de que \"BANG BANG\" lograra Perfect All-Kill en Corea y llevara el sonido del grupo a audiencias globales.",
            "La ceremonia de los 69.º Premios Grammy se celebrará el 7 de febrero de 2027 en el Crypto.com Arena de Los Ángeles, marcando un nuevo capítulo en la proyección internacional de IVE."
        ],
        videos: [
            {
                title: "IVE 아이브 'BANG BANG' MV Oficial",
                youtubeId: "9qkpcLK422o"
            }
        ],
        source: "Recording Academy · Grammy.com · Noviembre 2026"
    },
    {
        id: "news-ive-mma-2026-daesang",
        title: "IVE conquista 5 trofeos y el Daesang a Canción del Año en los Melon Music Awards 2026",
        category: "Premios",
        date: "15 de noviembre de 2026",
        isoDate: "2026-11-15",
        isWeekly: false,
        image: "img/news-ive-mma-2026.jpg",
        imageAlt: "IVE sobre el escenario del Gocheok Sky Dome durante los Melon Music Awards 2026",
        summary: "En el Gocheok Sky Dome de Seúl, el grupo se llevó Best Song of the Year por \"BANG BANG\", sumando 11 Daesangs en su carrera con un despliegue escénico en 4K.",
        content: [
            "Durante la segunda noche de los Melon Music Awards 2026 en el Gocheok Sky Dome de Seúl, IVE se consagró como una de las grandes triunfadoras de la edición al llevarse cinco galardones, incluido el premio mayor Best Song of the Year (Daesang) por \"BANG BANG\".",
            "Con este reconocimiento el sexteto alcanzó un total acumulado de 11 premios Daesang en su trayectoria, consolidando su dominio digital y escénico rumbo a su quinto aniversario.",
            "Su presentación completa de la gala incluyó un potente medley de \"DEAR. CUPID\", \"BANG BANG\" y \"Looks Can Kill\", disponible en calidad 4K en el canal oficial de Melon."
        ],
        videos: [
            {
                title: "[#MMA2026] IVE - DEAR. CUPID + BANGBANG + Looks Can Kill (4K)",
                youtubeId: "tVzFbxTKaDI"
            }
        ],
        source: "Melon Music Awards 2026 · Chosun / Manila Bulletin · Noviembre 2026"
    },
    {
        id: "news-looks-can-kill-ep",
        title: "IVE estrena su 5th EP \"Looks Can Kill\" con una apuesta visual estilo Girl Hero",
        category: "Lanzamientos",
        date: "26 de octubre de 2026",
        isoDate: "2026-10-26",
        isWeekly: false,
        image: "img/yujin.jpg",
        imageAlt: "An Yu-jin en foto conceptual de Looks Can Kill",
        summary: "El quinto mini álbum combina acción cinematográfica, proyecciones urbanas y temas destacados como \"Looks Can Kill\", \"Mirror Mirror\" y \"SNAKESKIN\".",
        content: [
            "El 26 de octubre de 2026 IVE lanzó su quinto EP titulado Looks Can Kill, apostando por un concepto \"Girl Hero\" de alto contraste cromático con elementos urbanos, metálicos y de acción cinematográfica.",
            "Las ediciones físicas Planet y los digipacks individuales por integrante destacaron por sus colores vibrantes y gráficos editoriales, acompañados de teasers proyectados sobre rascacielos en Seúl.",
            "El repertorio incluye el tema principal \"Looks Can Kill\" junto a cortes favoritos del fandom como \"Mirror Mirror\" y \"SNAKESKIN\"."
        ],
        source: "Starship Entertainment · Archivo de lanzamientos"
    },
    {
        id: "news-revive-plus",
        title: "La era \"REVIVE+\" marca el rumbo sonoro de IVE en 2026 con \"BLACKHOLE\" y \"BANG BANG\"",
        category: "Lanzamientos",
        date: "14 de septiembre de 2026",
        isoDate: "2026-09-14",
        isWeekly: false,
        image: "img/leeseo.jpg",
        imageAlt: "Leeseo en foto conceptual Challengers de REVIVE+",
        summary: "El segundo álbum de estudio del grupo impulsó las listas digitales y cimentó el éxito que llevó a IVE al podio de premios de fin de año.",
        content: [
            "Con su segundo álbum de estudio REVIVE+, IVE demostró una madurez artística que conectó tanto con el público coreano como con la audiencia internacional.",
            "Las sesiones conceptuales Challengers mostraron una faceta intensa y dramática de las seis integrantes, respaldada por sencillos de alto impacto en streaming como \"BANG BANG\" y \"BLACKHOLE\".",
            "Este impulso comercial y crítico preparó el terreno para la llegada posterior de Looks Can Kill y su reconocimiento en los premios de noviembre."
        ],
        source: "Archivo Discográfico DiVE · 2026"
    },
    {
        id: "news-wonyoung-bulgari",
        title: "Jang Wonyoung acapara titulares en el evento Bulgari Eclettica en Seúl",
        category: "Moda y Redes",
        date: "12 de mayo de 2026",
        isoDate: "2026-05-12",
        isWeekly: false,
        image: "img/wonyoung.jpg",
        imageAlt: "Jang Wonyoung en el evento Bulgari Eclettica en Seúl",
        summary: "La integrante de IVE asistió a la gala de alta joyería en Seúl reafirmando su presencia como ícono editorial de la cuarta generación.",
        content: [
            "Jang Wonyoung fue una de las figuras más fotografiadas durante el evento Bulgari Eclettica celebrado en Seúl el 12 de mayo de 2026.",
            "Con un collar de alta joyería en tonos rubí y diamantes sobre un vestido negro minimalista, su aparición recorrió portadas de moda y plataformas sociales internacionales.",
            "Su actividad en eventos de lujo a lo largo del año fortaleció la proyección global de IVE más allá de los escenarios musicales."
        ],
        source: "Archivo de Moda y Eventos · Mayo 2026"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const coverStoryContainer = document.getElementById("gqCoverStory");
    const latestSidebarContainer = document.getElementById("gqLatestSidebar");
    const weeklyContainer = document.getElementById("weeklyNewsGrid");
    const archiveContainer = document.getElementById("archiveNewsGrid");
    const categoryBar = document.getElementById("newsCategoryFilters");
    const searchInput = document.getElementById("newsSearchInput");
    const articleContainer = document.getElementById("gqArticleContainer");
    const relatedContainer = document.getElementById("relatedNewsGrid");

    let selectedCategory = "Todas";
    let searchQuery = "";

    const getArticleUrl = (id) => `article.html?id=${encodeURIComponent(id)}`;

    const isFileProtocol = window.location.protocol === "file:";

    const buildVideosHtml = (videos) => {
        if (!videos || videos.length === 0) {
            return "";
        }
        return videos.map((video) => {
            const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
            const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`;
            const maxResThumb = `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`;
            const fallbackThumb = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

            if (isFileProtocol) {
                return `
                    <div class="news-video-item">
                        <div class="news-video-head">
                            <span class="news-video-label">${video.title}</span>
                            <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="news-video-ext">Ver en YouTube ↗</a>
                        </div>
                        <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="news-video-frame news-video-fallback" aria-label="Reproducir ${video.title} en YouTube">
                            <img src="${maxResThumb}" alt="${video.title}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fallbackThumb}';">
                            <span class="news-video-play-btn" aria-hidden="true">
                                <svg viewBox="0 0 68 48" width="68" height="48">
                                    <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                                    <path d="M45 24 27 14v20" fill="#ffffff"></path>
                                </svg>
                            </span>
                            <span class="news-video-badge">Abrir en YouTube ↗</span>
                        </a>
                    </div>
                `;
            }

            return `
                <div class="news-video-item">
                    <div class="news-video-head">
                        <span class="news-video-label">${video.title}</span>
                        <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="news-video-ext">YouTube ↗</a>
                    </div>
                    <div class="news-video-frame">
                        <iframe
                            src="${embedUrl}"
                            title="${video.title}"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allowfullscreen
                            loading="lazy">
                        </iframe>
                    </div>
                </div>
            `;
        }).join("");
    };

    const ensureInstagramEmbedScript = () => {
        if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
            window.instgrm.Embeds.process();
            return;
        }
        const existing = document.querySelector("script[data-instgrm-embed-script]");
        if (existing) {
            return;
        }
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.instagram.com/embed.js";
        script.setAttribute("data-instgrm-embed-script", "true");
        script.onload = () => {
            if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
                window.instgrm.Embeds.process();
            }
        };
        document.body.appendChild(script);
    };

    const normalizeInstagramEmbed = (rawUrl) => {
        const cleanUrl = (rawUrl || "").trim().split("?")[0].replace(/\/+$/, "");
        const postMatch = cleanUrl.match(/^https?:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([^/]+)$/i);
        if (postMatch) {
            const type = postMatch[1].toLowerCase();
            const code = postMatch[2];
            return {
                isPost: true,
                permalink: `https://www.instagram.com/${type}/${code}/`,
                iframeSrc: `https://www.instagram.com/${type}/${code}/embed/captioned/`
            };
        }
        const profileMatch = cleanUrl.match(/^https?:\/\/(?:www\.)?instagram\.com\/([^/]+)$/i);
        if (profileMatch) {
            const handle = profileMatch[1];
            return {
                isPost: false,
                permalink: `https://www.instagram.com/${handle}/`,
                iframeSrc: `https://www.instagram.com/${handle}/embed`
            };
        }
        return {
            isPost: false,
            permalink: rawUrl,
            iframeSrc: ""
        };
    };

    const buildSocialEmbedsHtml = (embeds, fallbackImage) => {
        if (!Array.isArray(embeds) || embeds.length === 0) {
            return { html: "", needsInstagramScript: false };
        }
        let needsInstagramScript = false;

        const cardsHtml = embeds.map((embed) => {
            const platform = (embed.platform || "").toLowerCase();
            const safeUrl = embed.url || "#";
            const labelHandle = embed.handle || (platform === "berriz" ? "IVE en Berriz" : "@ivestarship");
            const labelTitle = embed.title || (platform === "berriz" ? "Publicación oficial en Berriz" : "Publicación oficial en Instagram");

            if (platform === "instagram") {
                const ig = normalizeInstagramEmbed(safeUrl);
                let bodyHtml = "";
                if (ig.isPost && !isFileProtocol) {
                    needsInstagramScript = true;
                    bodyHtml = `
                        <div class="gq-social-ig-blockquote">
                            <blockquote
                                class="instagram-media"
                                data-instgrm-captioned
                                data-instgrm-permalink="${ig.permalink}"
                                data-instgrm-version="14">
                                <a href="${ig.permalink}" target="_blank" rel="noopener noreferrer">${labelTitle}</a>
                            </blockquote>
                        </div>
                    `;
                } else if (ig.iframeSrc) {
                    bodyHtml = `
                        <div class="gq-social-iframe-wrap${ig.isPost ? " is-post" : ""}">
                            <iframe
                                src="${ig.iframeSrc}"
                                title="${labelTitle}"
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                    `;
                }
                return `
                    <div class="gq-social-card gq-social-card-instagram">
                        <div class="gq-social-bar">
                            <div class="gq-social-identity">
                                <span class="gq-social-badge gq-social-badge-ig">Instagram</span>
                                <div>
                                    <strong>${labelHandle} <span class="ig-verified" title="Cuenta Oficial">✓</span></strong>
                                    <small>${labelTitle}</small>
                                </div>
                            </div>
                            <a href="${ig.permalink}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-accent">Ver en Instagram ↗</a>
                        </div>
                        ${bodyHtml}
                        ${embed.caption ? `<p class="gq-social-caption">${embed.caption}</p>` : ""}
                        <p class="gq-social-note">¿No carga el visualizador por bloqueo de cookies o modo local? Ábrelo directamente en <a href="${ig.permalink}" target="_blank" rel="noopener noreferrer">${ig.permalink.replace(/^https?:\/\/(www\.)?/, "")}</a>.</p>
                    </div>
                `;
            }

            const previewSrc = embed.previewImage || fallbackImage || "";
            return `
                <div class="gq-social-card gq-social-card-berriz">
                    <div class="gq-social-bar">
                        <div class="gq-social-identity">
                            <span class="gq-social-badge gq-social-badge-berriz">Berriz</span>
                            <div>
                                <strong>${labelHandle} <span class="ig-verified" title="Comunidad Oficial">✓</span></strong>
                                <small>${labelTitle}</small>
                            </div>
                        </div>
                        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Abrir en Berriz ↗</a>
                    </div>
                    ${previewSrc ? `
                        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="gq-berriz-preview" aria-label="Abrir ${labelTitle} en Berriz">
                            <img src="${previewSrc}" alt="${labelTitle}" loading="lazy" decoding="async">
                            <span class="gq-berriz-overlay">Ver publicación oficial en Berriz ↗</span>
                        </a>
                    ` : ""}
                    ${embed.caption ? `<p class="gq-social-caption">${embed.caption}</p>` : ""}
                </div>
            `;
        }).join("");

        return { html: cardsHtml, needsInstagramScript };
    };

    const getVideosGridClass = (videos) => (videos && videos.length === 1 ? "news-videos-grid single-video" : "news-videos-grid");

    const buildLocalVideoNotice = () => (isFileProtocol
        ? "<p class=\"news-video-local-note\">Estás abriendo el sitio como archivo local (<code>file://</code>). YouTube bloquea la reproducción embebida directa sin servidor HTTP (Error 153); haz clic en la miniatura para abrirlo en YouTube o inicia el sitio en <code>http://localhost</code> para reproducirlo integrado aquí.</p>"
        : "");

    const buildFeaturedVideoCard = (item, showBadge) => {
        const card = document.createElement("article");
        const href = getArticleUrl(item.id);
        card.className = "news-card news-card-featured";
        card.innerHTML = `
            <div class="news-featured-top">
                <a href="${href}" class="news-featured-cover" aria-label="Leer artículo: ${item.title}">
                    <img src="${item.image}" alt="${item.imageAlt}" decoding="async">
                </a>
                <div class="news-featured-head">
                    <div class="news-featured-badges">
                        <span class="gq-kicker">${item.category}</span>
                        ${showBadge ? "<span class=\"news-week-inline\">Esta semana</span>" : ""}
                        <span class="news-date">${item.date}</span>
                    </div>
                    <h3><a href="${href}" class="news-title-link">${item.title}</a></h3>
                    <p class="news-summary">${item.summary}</p>
                    <a href="${href}" class="gq-read-link">Leer artículo completo →</a>
                </div>
            </div>
            <div class="${getVideosGridClass(item.videos)}">
                ${buildVideosHtml(item.videos)}
            </div>
            ${buildLocalVideoNotice()}
            <div class="news-featured-foot">
                <span class="member-meta">${item.source}</span>
                <a href="${href}" class="btn btn-outline-dark btn-sm">Abrir nota editorial</a>
            </div>
        `;
        return card;
    };

    const buildNewsCard = (item, showBadge, compact) => {
        if (!compact && item.isFeaturedVideo && item.videos && item.videos.length > 0) {
            return buildFeaturedVideoCard(item, showBadge);
        }
        const card = document.createElement("article");
        const href = getArticleUrl(item.id);
        card.className = "news-card gq-news-card";
        card.innerHTML = `
            <a href="${href}" class="news-photo-wrap" aria-label="Leer artículo: ${item.title}">
                <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" decoding="async">
                ${showBadge && item.isWeekly ? "<span class=\"news-week-pill\">Esta semana</span>" : ""}
            </a>
            <div class="news-body">
                <div class="gq-card-meta">
                    <span class="gq-kicker">${item.category}</span>
                    <span class="news-date">${item.date}</span>
                </div>
                <h3><a href="${href}" class="news-title-link">${item.title}</a></h3>
                <p class="news-summary">${item.summary}</p>
                <div class="news-actions">
                    <a href="${href}" class="gq-read-link">Leer artículo →</a>
                </div>
            </div>
        `;
        return card;
    };

    const renderArchive = () => {
        if (!archiveContainer) {
            return;
        }
        archiveContainer.innerHTML = "";
        const q = searchQuery.trim().toLowerCase();
        const filtered = diveNewsData.filter((item) => {
            const matchCat = selectedCategory === "Todas" || item.category === selectedCategory;
            const matchSearch = !q
                || item.title.toLowerCase().includes(q)
                || item.summary.toLowerCase().includes(q)
                || item.category.toLowerCase().includes(q);
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            archiveContainer.innerHTML = "<article class=\"panel-card\"><p>No se encontraron noticias para esa búsqueda.</p></article>";
            return;
        }

        filtered.forEach((item) => {
            archiveContainer.appendChild(buildNewsCard(item, true, false));
        });
    };

    const renderArticlePage = () => {
        if (!articleContainer) {
            return;
        }
        const params = new URLSearchParams(window.location.search);
        const requestedId = params.get("id");
        const item = diveNewsData.find((entry) => entry.id === requestedId) || diveNewsData[0];

        document.title = item.title + " - DiVE Community Portal";
        document.getElementById("articleCategory").textContent = item.category;
        document.getElementById("articleTitle").textContent = item.title;
        document.getElementById("articleSummary").textContent = item.summary;
        document.getElementById("articleDate").textContent = item.date;
        document.getElementById("articleSource").textContent = item.source;

        const wordCount = item.content.join(" ").split(/\s+/).length;
        const minutes = Math.max(1, Math.round(wordCount / 180));
        document.getElementById("articleReadTime").textContent = minutes + " min de lectura";

        const heroImg = document.getElementById("articleHeroImg");
        heroImg.src = item.image;
        heroImg.alt = item.imageAlt;
        document.getElementById("articleHeroCaption").textContent = item.imageAlt + " · " + item.source;

        const bodyEl = document.getElementById("articleBody");
        const bodyImages = Array.isArray(item.bodyImages) ? item.bodyImages : [];
        const bodyCarousel = item.bodyCarousel && Array.isArray(item.bodyCarousel.slides) && item.bodyCarousel.slides.length > 0
            ? item.bodyCarousel
            : null;
        const buildInlineFigure = (imgItem) => `
            <figure class="gq-article-inline-figure">
                <img src="${imgItem.src}" alt="${imgItem.alt}" loading="lazy" decoding="async">
                ${imgItem.caption ? `<figcaption>${imgItem.caption}</figcaption>` : ""}
            </figure>
        `;
        const buildInlineCarousel = (carousel) => {
            const total = carousel.slides.length;
            const slidesHtml = carousel.slides.map((slide, idx) => `
                <div class="gq-carousel-slide" data-slide-index="${idx}">
                    <img src="${slide.src}" alt="${slide.alt}" loading="lazy" decoding="async">
                </div>
            `).join("");
            const thumbsHtml = carousel.slides.map((slide, idx) => `
                <button type="button" class="gq-carousel-thumb${idx === 0 ? " active" : ""}" data-carousel-goto="${idx}" aria-label="Ver imagen ${idx + 1} de ${total}: ${slide.alt}">
                    <img src="${slide.src}" alt="" loading="lazy" decoding="async">
                </button>
            `).join("");
            return `
                <section class="gq-article-carousel" data-article-carousel aria-roledescription="carousel" aria-label="${carousel.title || "Galería de imágenes"}">
                    <div class="gq-carousel-head">
                        <div>
                            <span class="gq-kicker">Galería · Carrusel</span>
                            ${carousel.title ? `<h3>${carousel.title}</h3>` : ""}
                        </div>
                        <span class="gq-carousel-counter" data-carousel-counter>1 / ${total}</span>
                    </div>
                    <div class="gq-carousel-stage">
                        <button type="button" class="gq-carousel-btn gq-carousel-prev" data-carousel-prev aria-label="Imagen anterior">&#8249;</button>
                        <div class="gq-carousel-viewport">
                            <div class="gq-carousel-track" data-carousel-track>
                                ${slidesHtml}
                            </div>
                        </div>
                        <button type="button" class="gq-carousel-btn gq-carousel-next" data-carousel-next aria-label="Siguiente imagen">&#8250;</button>
                    </div>
                    <p class="gq-carousel-caption" data-carousel-caption>${carousel.slides[0].caption || carousel.slides[0].alt}</p>
                    <div class="gq-carousel-thumbs" role="tablist" aria-label="Miniaturas de la galería">
                        ${thumbsHtml}
                    </div>
                </section>
            `;
        };

        const usedBodyImages = new Set();
        let carouselInserted = false;
        const bodyParts = item.content.map((paragraph, index) => {
            let block = `<p>${paragraph}</p>`;
            bodyImages.forEach((imgItem, imgIdx) => {
                if (imgItem.afterParagraph === index + 1) {
                    usedBodyImages.add(imgIdx);
                    block += buildInlineFigure(imgItem);
                }
            });
            if (bodyCarousel && bodyCarousel.afterParagraph === index + 1 && !carouselInserted) {
                carouselInserted = true;
                block += buildInlineCarousel(bodyCarousel);
            }
            return block;
        });
        bodyImages.forEach((imgItem, imgIdx) => {
            if (!usedBodyImages.has(imgIdx)) {
                bodyParts.push(buildInlineFigure(imgItem));
            }
        });
        if (bodyCarousel && !carouselInserted) {
            bodyParts.push(buildInlineCarousel(bodyCarousel));
        }
        bodyEl.innerHTML = bodyParts.join("");

        if (bodyCarousel) {
            const carouselEl = bodyEl.querySelector("[data-article-carousel]");
            if (carouselEl) {
                const track = carouselEl.querySelector("[data-carousel-track]");
                const counter = carouselEl.querySelector("[data-carousel-counter]");
                const captionEl = carouselEl.querySelector("[data-carousel-caption]");
                const thumbs = Array.from(carouselEl.querySelectorAll("[data-carousel-goto]"));
                const prevBtn = carouselEl.querySelector("[data-carousel-prev]");
                const nextBtn = carouselEl.querySelector("[data-carousel-next]");
                const total = bodyCarousel.slides.length;
                let current = 0;

                const updateCarousel = (nextIndex) => {
                    current = (nextIndex + total) % total;
                    track.style.transform = `translateX(-${current * 100}%)`;
                    counter.textContent = `${current + 1} / ${total}`;
                    captionEl.textContent = bodyCarousel.slides[current].caption || bodyCarousel.slides[current].alt;
                    thumbs.forEach((btn, idx) => {
                        btn.classList.toggle("active", idx === current);
                        btn.setAttribute("aria-selected", idx === current ? "true" : "false");
                    });
                };

                prevBtn.addEventListener("click", () => updateCarousel(current - 1));
                nextBtn.addEventListener("click", () => updateCarousel(current + 1));
                thumbs.forEach((btn) => {
                    btn.addEventListener("click", () => {
                        updateCarousel(Number(btn.getAttribute("data-carousel-goto")));
                    });
                });

                let touchStartX = null;
                carouselEl.addEventListener("touchstart", (ev) => {
                    if (ev.touches && ev.touches.length === 1) {
                        touchStartX = ev.touches[0].clientX;
                    }
                }, { passive: true });
                carouselEl.addEventListener("touchend", (ev) => {
                    if (touchStartX === null || !ev.changedTouches || ev.changedTouches.length === 0) {
                        return;
                    }
                    const deltaX = ev.changedTouches[0].clientX - touchStartX;
                    touchStartX = null;
                    if (Math.abs(deltaX) > 40) {
                        updateCarousel(deltaX < 0 ? current + 1 : current - 1);
                    }
                }, { passive: true });

                updateCarousel(0);
            }
        }

        const socialEl = document.getElementById("articleSocialEmbeds");
        if (socialEl) {
            if (Array.isArray(item.socialEmbeds) && item.socialEmbeds.length > 0) {
                const rendered = buildSocialEmbedsHtml(item.socialEmbeds, item.image);
                socialEl.innerHTML = `
                    <div class="gq-videos-header">
                        <span class="gq-kicker">Publicación Oficial</span>
                        <h3>Post embebido en redes</h3>
                    </div>
                    <div class="gq-social-embeds-grid${item.socialEmbeds.length === 1 ? " single-embed" : ""}">
                        ${rendered.html}
                    </div>
                `;
                socialEl.style.display = "block";
                if (rendered.needsInstagramScript) {
                    ensureInstagramEmbedScript();
                }
            } else {
                socialEl.innerHTML = "";
                socialEl.style.display = "none";
            }
        }

        const videosEl = document.getElementById("articleVideos");
        if (videosEl) {
            if (item.videos && item.videos.length > 0) {
                videosEl.innerHTML = `
                    <div class="gq-videos-header">
                        <span class="gq-kicker">Multimedia</span>
                        <h3>Videos relacionados</h3>
                    </div>
                    <div class="${getVideosGridClass(item.videos)}">${buildVideosHtml(item.videos)}</div>
                    ${buildLocalVideoNotice()}
                `;
                videosEl.style.display = "block";
            } else {
                videosEl.innerHTML = "";
                videosEl.style.display = "none";
            }
        }

        if (relatedContainer) {
            relatedContainer.innerHTML = "";
            const others = diveNewsData.filter((entry) => entry.id !== item.id);
            const sameCategory = others.filter((entry) => entry.category === item.category);
            const recentOthers = others.filter((entry) => entry.category !== item.category);
            const recommendations = [...sameCategory, ...recentOthers].slice(0, 3);

            recommendations.forEach((rec) => {
                relatedContainer.appendChild(buildNewsCard(rec, true, true));
            });
        }
    };

    const renderFrontPage = () => {
        if (!coverStoryContainer || diveNewsData.length === 0) {
            return;
        }
        const cover = diveNewsData[0];
        const coverHref = getArticleUrl(cover.id);
        const coverVideoBlock = cover.videos && cover.videos.length > 0
            ? `
                <div class="gq-cover-video-block">
                    <div class="${getVideosGridClass(cover.videos)}">${buildVideosHtml(cover.videos)}</div>
                    ${buildLocalVideoNotice()}
                </div>
            `
            : "";

        coverStoryContainer.innerHTML = `
            <article class="gq-cover-story">
                <a href="${coverHref}" class="gq-cover-photo" aria-label="Leer historia de portada: ${cover.title}">
                    <img src="${cover.image}" alt="${cover.imageAlt}" fetchpriority="high" decoding="async">
                    <span class="gq-cover-badge">Portada · ${cover.category}</span>
                </a>
                <div class="gq-cover-copy">
                    <div class="gq-cover-meta">
                        <span class="gq-kicker">${cover.category}</span>
                        <span class="news-date">${cover.date}</span>
                    </div>
                    <h1><a href="${coverHref}" class="news-title-link">${cover.title}</a></h1>
                    <p class="gq-cover-deck">${cover.summary}</p>
                    <div class="gq-cover-foot">
                        <a href="${coverHref}" class="gq-read-link">Leer historia de portada →</a>
                        <span class="member-meta">${cover.source}</span>
                    </div>
                </div>
                ${coverVideoBlock}
            </article>
        `;

        if (latestSidebarContainer) {
            const latestItems = diveNewsData.slice(1, 5);
            latestSidebarContainer.innerHTML = latestItems.map((entry) => {
                const href = getArticleUrl(entry.id);
                return `
                    <article class="gq-latest-item">
                        <div class="gq-latest-copy">
                            <div class="gq-latest-meta">
                                <span class="gq-kicker">${entry.category}</span>
                                <span class="news-date">${entry.date}</span>
                            </div>
                            <h3><a href="${href}" class="news-title-link">${entry.title}</a></h3>
                        </div>
                        <a href="${href}" class="gq-latest-thumb" aria-label="Leer: ${entry.title}">
                            <img src="${entry.image}" alt="${entry.imageAlt}" loading="lazy" decoding="async">
                        </a>
                    </article>
                `;
            }).join("");
        }
    };

    if (coverStoryContainer) {
        renderFrontPage();
    }

    if (weeklyContainer) {
        if (coverStoryContainer) {
            const remaining = diveNewsData.slice(5);
            const preferredCategories = ["Premios", "Lanzamientos", "Moda y Redes", "Eventos"];
            const picked = [];
            preferredCategories.forEach((cat) => {
                if (picked.length < 3) {
                    const match = remaining.find((entry) => entry.category === cat && !picked.includes(entry));
                    if (match) {
                        picked.push(match);
                    }
                }
            });
            remaining.forEach((entry) => {
                if (picked.length < 3 && !picked.includes(entry)) {
                    picked.push(entry);
                }
            });
            picked.forEach((item) => {
                weeklyContainer.appendChild(buildNewsCard(item, false, true));
            });
        } else {
            const weeklyItems = diveNewsData.filter((item) => item.isWeekly);
            weeklyItems.forEach((item) => {
                weeklyContainer.appendChild(buildNewsCard(item, false, false));
            });
        }
    }

    if (archiveContainer) {
        renderArchive();
    }

    if (articleContainer) {
        renderArticlePage();
    }

    if (categoryBar) {
        categoryBar.addEventListener("click", (event) => {
            const chip = event.target.closest("button[data-news-cat]");
            if (!chip) {
                return;
            }
            categoryBar.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
            chip.classList.add("active");
            selectedCategory = chip.getAttribute("data-news-cat");
            renderArchive();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value;
            renderArchive();
        });
    }
});
