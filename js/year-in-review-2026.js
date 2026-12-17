// Motor interactivo del Especial: IVE 2026 Year in Review (DiVE Community Portal)
const yirTimelineData = [
    {
        month: "Enero 2026",
        category: "variedades",
        categoryLabel: "Variedades y Redes",
        title: "El año arranca en \"Atelier IVE\" y con honores en variedades",
        summary: "IVE abrió 2026 con su Season's Greetings \"Atelier IVE\" de estética artística, mientras An Yu-jin consolidaba su reinado televisivo al recibir el premio a \"Female Variety Idol\" en los Korea First Brand Awards tras brillar en Earth Arcade 3 y Crime Scene Zero.",
        highlight: "Hito: Atelier IVE · Female Variety Idol (An Yu-jin)"
    },
    {
        month: "Febrero 2026",
        category: "musica",
        categoryLabel: "Música",
        title: "El fenómeno \"REVIVE+\": PAK con \"BANG BANG\" y seis solos de estudio",
        summary: "El 9 de febrero llegó el prelanzamiento \"BANG BANG\" (logrando Perfect All-Kill en Corea) y el 23 de febrero se estrenó el segundo álbum completo \"REVIVE+\" junto al sencillo principal \"BLACKHOLE\" y las versiones de estudio de los seis temas individuales de las integrantes.",
        highlight: "2.º LP · 12 pistas · Victorias en M Countdown, Music Bank, Music Core e Inkigayo"
    },
    {
        month: "Marzo 2026",
        category: "musica",
        categoryLabel: "Música",
        title: "\"BLACKHOLE\" se suma a la racha de trofeos musicales",
        summary: "El 4 de marzo, el segundo tema titular de \"REVIVE+\" obtuvo su primera victoria en Show Champion, cerrando un bloque promocional impecable en Corea antes de empacar maletas para la gran ruta internacional de la gira mundial.",
        highlight: "4 de marzo · Primer trofeo musical de \"BLACKHOLE\""
    },
    {
        month: "Abril 2026",
        category: "gira",
        categoryLabel: "Gira y Viajes",
        title: "Estreno de \"ARCH·IVE\" y noches inolvidables en Kyocera Dome Osaka",
        summary: "En paralelo al estreno de su nuevo formato web-variety \"ARCH·IVE (앜아이브)\" (sucesor tras seis temporadas de 1,2,3 IVE), el sexteto llevó \"SHOW WHAT I AM\" a Kuala Lumpur (4 abr), dos noches en el Kyocera Dome Osaka (18-19 abr) y Manila (25 abr).",
        highlight: "Debut de ARCH·IVE · Doble fecha en Kyocera Dome Osaka"
    },
    {
        month: "Mayo 2026",
        category: "musica",
        categoryLabel: "Música",
        title: "\"LUCID DREAM\": Apple App Store y portadas ilustradas por Junji Ito",
        summary: "El 4.º EP japonés (20 y 27 de mayo) sorprendió por sus alianzas culturales: \"Fashion\" sonorizó la campaña de Apple App Store y \"JIGSAW\" fue el tema del drama de TV Tokyo basado en Junji Ito, con ediciones físicas ilustradas por el maestro del manga. Además actuaron en Singapur y Macao.",
        highlight: "4.º EP japonés · Colaboraciones con Apple App Store y Junji Ito"
    },
    {
        month: "Junio 2026",
        category: "gira",
        categoryLabel: "Gira y Viajes",
        title: "Ruta por Oceanía y noche consagratoria en el Tokyo Dome",
        summary: "Junio llevó a IVE por el hemisferio sur con paradas en Sídney (13 jun), Melbourne (16 jun) y Auckland (20 jun), culminando apenas cuatro días después con un esperado regreso al mítico Tokyo Dome el 24 de junio.",
        highlight: "Sídney · Melbourne · Auckland · Tokyo Dome (24 jun)"
    },
    {
        month: "Julio - Agosto 2026",
        category: "gira",
        categoryLabel: "Gira y Viajes",
        title: "Ocho arenas en Norteamérica de costa a costa",
        summary: "Entre el 21 de julio y el 9 de agosto, IVE recorrió Canadá y Estados Unidos en ocho grandes arenas: Toronto, Montreal, Newark, Austin, el Kia Forum de Los Ángeles, Oakland, Seattle y Vancouver, dejando vlogs, gastronomía local y miles de DIVEs coreando sus temas en vivo.",
        highlight: "8 arenas en EE. UU. y Canadá · 21 jul al 9 ago"
    },
    {
        month: "Septiembre 2026",
        category: "gira",
        categoryLabel: "Gira y Viajes",
        title: "Tripletes agotados en Hong Kong y Taipéi",
        summary: "El cierre del tramo internacional de otoño de \"SHOW WHAT I AM\" confirmó el poder de convocatoria del grupo en Asia con tres noches consecutivas en el AsiaWorld-Arena de Hong Kong (4-6 sep) y otras tres en el Taipei Arena (11-13 sep).",
        highlight: "6 noches en 10 días · Hong Kong y Taipéi"
    },
    {
        month: "Octubre 2026",
        category: "musica",
        categoryLabel: "Música",
        title: "\"Looks Can Kill\": estética Girl Hero, millón de copias y Zara Larsson",
        summary: "El 5.º EP (prelanzamiento 19 oct, estreno 26 oct) debutó #1 en tendencias globales de YouTube con su \"sniper dance\", superó el millón de ventas e incluyó letras de Rei (\"Looks Can Kill\"), Gaeul y Liz (\"CRUMBS\") más la coautoría de Zara Larsson en \"Glow Motion\".",
        highlight: "+1 millón de copias · Letras de Rei, Gaeul y Liz · Dolby Atmos"
    },
    {
        month: "Noviembre 2026",
        category: "premios",
        categoryLabel: "Premios",
        title: "Nominación a los 69.º Grammy, 5 trofeos en MMA y doble triunfo en MAMA",
        summary: "Un mes histórico en la vitrina de IVE: nominación a los 69.º Premios Grammy por \"BANG BANG\", cinco galardones incluido el Daesang a Canción del Año en los Melon Music Awards 2026, doble trofeo en los MAMA Awards y el estreno de la cuenta de TikTok de Rei.",
        highlight: "Grammy 69 · Daesang MMA 2026 · MAMA 2026"
    },
    {
        month: "Diciembre 2026 (Parte 1)",
        category: "variedades",
        categoryLabel: "Variedades y Redes",
        title: "5.º Aniversario, DIVE DAY, \"Renegade\" y 2,026 drones en Estambul",
        summary: "El sexteto celebró cinco años desde \"ELEVEN\" en Berriz, estrenó \"Renegade\" junto a PUBG con letra de Tablo, brilló en los AAA de Kaohsiung y debutó el tema en vivo en Estambul durante PUBG UNITED 2026 antes de entrar al Top 10 anual de Billboard Boxscore.",
        highlight: "5.º aniversario · Top 10 Billboard Boxscore · PUBG UNITED Estambul"
    },
    {
        month: "Diciembre 2026 (Parte 2)",
        category: "premios",
        categoryLabel: "Premios",
        title: "NME, Billboard, Tokio y cierre navideño en las galas de Corea",
        summary: "Billboard incluyó a \"REVIVE+\" entre los 25 mejores discos K-Pop y NME eligió \"Odd (GAEUL Solo)\" entre las 50 mejores canciones de 2026. Tras brillar en Tokio (con Wonyoung por 5.º año como MC), IVE cierra diciembre en SBS Gayo Daejeon 30th (con An Yu-jin como MC Día 1) y MBC Music Festival.",
        highlight: "NME Top 50 · Billboard Top 25 · SBS Gayo Daejeon 30th · MBC"
    }
];

const yirErasData = [
    {
        id: "revive",
        label: "REVIVE+ (Feb 2026)",
        title: "2.º Álbum de Estudio: REVIVE+",
        image: "img/reviveera.jpg",
        imageAlt: "Concepto oficial de la era REVIVE+ de IVE",
        meta: ["Prelanzamiento: 9 feb 2026", "Álbum: 23 feb 2026", "12 pistas · 6 solos", "Billboard Top 25 Albums"],
        description: "La gran declaración artística de IVE en 2026. Combinó el impacto masivo de \"BANG BANG\" (Perfect All-Kill, nominada al Grammy y Daesang en MMA) y la atmósfera magnética de \"BLACKHOLE\" con un regalo histórico para DIVE: las seis canciones individuales que cada integrante presentó en gira, llevadas por fin al estudio.",
        tracks: [
            { name: "01. BLACKHOLE", note: "Sencillo principal · 1.ª victoria en Show Champion (4 mar)", featured: true },
            { name: "02. BANG BANG", note: "Prelanzamiento · Perfect All-Kill · Nominada al Grammy 69", featured: true },
            { name: "03. Hush (숨바꼭질)", note: "Pista B-side de corte atmosférico" },
            { name: "04. Stuck In Your Head (악성코드)", note: "Sonido pop enérgico y adictivo" },
            { name: "05. Fireworks · 06. HOT COFFEE", note: "Doble cierre grupal del bloque central" },
            { name: "07. 8 (Jang Wonyoung Solo)", note: "Elegancia y carisma escénico en solitario" },
            { name: "08. Odd (Gaeul Solo)", note: "Primera letra de Gaeul · Top 50 Songs of 2026 por NME", featured: true },
            { name: "09. Super ICY (Leeseo Solo)", note: "Fuerza juvenil y actitud brillante" },
            { name: "10. Unreal (Liz Solo)", note: "Despliegue vocal etéreo y emocional" },
            { name: "11. In Your Heart (Rei Solo)", note: "Sensibilidad dulce y sello personal de Rei" },
            { name: "12. Force (An Yu-jin Solo)", note: "Presencia arrolladora y potencia de líder" }
        ]
    },
    {
        id: "lucid",
        label: "LUCID DREAM (May 2026)",
        title: "4.º EP Japonés: LUCID DREAM",
        image: "img/news-ive-billboard-japan-2026.jpg",
        imageAlt: "Visual oficial de IVE para el lanzamiento japonés LUCID DREAM",
        meta: ["Digital: 20 may 2026", "EP físico: 27 may 2026", "Top 20 Billboard Japan", "280,277 copias"],
        description: "Más que un lanzamiento japonés, \"LUCID DREAM\" mostró la versatilidad cultural de IVE en Japón coincidiendo con sus conciertos en domos. Unió una campaña tecnológica global con Apple App Store y un cruce insólito con el universo de terror ilustrado por el mangaka Junji Ito.",
        tracks: [
            { name: "01. LUCID DREAM", note: "Tema principal original japonés · Enfoque onírico y emocional", featured: true },
            { name: "02. Fashion", note: "Canción oficial de campaña de Apple App Store (\"Every step, with the App Store\")", featured: true },
            { name: "03. JIGSAW", note: "Tema del drama de TV Tokyo con portadas especiales dibujadas por Junji Ito", featured: true },
            { name: "04. REBEL HEART (Japanese Ver.)", note: "Adaptación japonesa de su gran himno" },
            { name: "05. ATTITUDE (Japanese Ver.)", note: "Versión japonesa de alta energía" },
            { name: "06. Thank U (Japanese Ver.)", note: "Cierre emotivo dedicado a DIVE en Japón" }
        ]
    },
    {
        id: "lck",
        label: "Looks Can Kill (Oct 2026)",
        title: "5.º EP: Looks Can Kill",
        image: "img/IVElooks.jpg",
        imageAlt: "Concepto Girl Hero del quinto EP Looks Can Kill de IVE",
        meta: ["Prelanzamiento: 19 oct 2026", "EP: 26 oct 2026", "+1M copias vendidas", "Selección Dolby Atmos Q4"],
        description: "Un giro teatral bajo el concepto \"Girl Hero\" donde el sexteto se involucró aún más en la narrativa musical. Con el viral \"sniper dance\", letras firmadas por tres integrantes y créditos internacionales de peso, consolidó la madurez creativa del grupo en el cierre de año.",
        tracks: [
            { name: "01. Looks Can Kill", note: "Letra con participación de Rei junto a Seo Ji-eum, Lil Cherry y Gaeko · #1 YouTube global", featured: true },
            { name: "02. Mirror Mirror", note: "Fantasía oscura que subvierte los cuentos clásicos" },
            { name: "03. SNAKESKIN", note: "Electropop elegante sobre transformación e identidad" },
            { name: "04. CRUMBS", note: "Electropop retro con participación lírica de Gaeul y Liz", featured: true },
            { name: "05. Girls Girls Girls", note: "Pop acelerado de empoderamiento femenino" },
            { name: "06. Glow Motion", note: "Synth-pop luminoso coescrito por la estrella sueca Zara Larsson", featured: true }
        ]
    },
    {
        id: "renegade",
        label: "Renegade · PUBG (Dic 2026)",
        title: "THE SQUAD: \"Renegade\" (PUBG x IVE)",
        image: "img/news-renegade-mv-2026.jpg",
        imageAlt: "IVE en el videoclip oficial de Renegade para THE SQUAD de PUBG",
        meta: ["Estreno: 2 dic 2026", "Letra de Tablo (Epik High)", "Estreno en vivo en Estambul", "2,026 drones en PMGC"],
        description: "IVE cerró el año rompiendo fronteras entre la música pop y los esports al inaugurar el proyecto musical estacional \"THE SQUAD\" de Krafton para PUBG: BATTLEGROUNDS y PUBG MOBILE, llevando su propuesta hasta el escenario mundial de Estambul.",
        tracks: [
            { name: "01. Renegade (MV Oficial)", note: "Guitarras épicas, estética táctica y letra coescrita por Tablo", featured: true },
            { name: "02. Estreno en vivo en Estambul", note: "Ceremonia de apertura de PUBG UNITED 2026 (11 dic) ante miles de fans", featured: true },
            { name: "03. Modelos legendarios in-game", note: "Mejoras visuales para los personajes de las seis integrantes en PC, consolas y móvil" },
            { name: "04. [IVE ON] Dance Practice Behind", note: "Ensayos coreográficos y momentos cómplices en el estudio (15 dic)" }
        ]
    }
];

const yirTourStopsData = [
    { region: "japon", date: "18 - 19 abr 2026", city: "Osaka, Japón", venue: "Kyocera Dome Osaka", note: "Doble concierto en domo celebrando el impulso de REVIVE+" },
    { region: "japon", date: "24 jun 2026", city: "Tokio, Japón", venue: "Tokyo Dome", note: "Noche estelar en el recinto emblemático tras el estreno de LUCID DREAM" },
    { region: "japon", date: "13 dic 2026", city: "Tokio, Japón", venue: "MUFG Stadium (Estadio Nacional)", note: "2026 Music Bank Global Festival in Japan · 5.º año de Wonyoung como MC" },
    { region: "asia", date: "4 abr 2026", city: "Kuala Lumpur, Malasia", venue: "Axiata Arena (Unifi Arena)", note: "Arranque primaveral de la ruta asiática 2026" },
    { region: "asia", date: "25 abr 2026", city: "Pasay (Manila), Filipinas", venue: "SM Mall of Asia Arena", note: "Encuentro multitudinario con DIVE filipino" },
    { region: "asia", date: "9 may 2026", city: "Singapur", venue: "Singapore Indoor Stadium", note: "Parada sudeste asiática en plena cuenta regresiva de LUCID DREAM" },
    { region: "asia", date: "23 - 24 may 2026", city: "Macao", venue: "The Venetian Arena", note: "Dos noches consecutivas con entradas de alta demanda" },
    { region: "asia", date: "4 - 6 sep 2026", city: "Hong Kong", venue: "AsiaWorld-Arena", note: "Triplete de conciertos consecutivos en otoño" },
    { region: "asia", date: "11 - 13 sep 2026", city: "Taipéi, Taiwán", venue: "Taipei Arena", note: "Tres noches seguidas cerrando la manga asiática internacional" },
    { region: "oceania", date: "13 jun 2026", city: "Sídney, Australia", venue: "Qudos Bank Arena", note: "Inicio de la travesía por Oceanía" },
    { region: "oceania", date: "16 jun 2026", city: "Melbourne, Australia", venue: "Rod Laver Arena", note: "Segunda gran arena australiana de la gira" },
    { region: "oceania", date: "20 jun 2026", city: "Auckland, Nueva Zelanda", venue: "Spark Arena", note: "Cierre de Oceanía antes de volar directo al Tokyo Dome" },
    { region: "norteamerica", date: "21 - 23 jul 2026", city: "Toronto y Montreal, Canadá", venue: "Scotiabank Arena · Bell Centre", note: "Apertura canadiense de la gira norteamericana" },
    { region: "norteamerica", date: "25 - 29 jul 2026", city: "Newark y Austin, EE. UU.", venue: "Prudential Center · Moody Center", note: "Costa Este y Texas encendidos con el repertorio de REVIVE+" },
    { region: "norteamerica", date: "1 - 4 ago 2026", city: "Los Ángeles y Oakland, EE. UU.", venue: "Kia Forum · Oakland Arena", note: "Doble parada californiana ante arenas colmadas" },
    { region: "norteamerica", date: "7 - 9 ago 2026", city: "Seattle y Vancouver", venue: "Climate Pledge Arena · Rogers Arena", note: "Cierre norteamericano del Pacífico Noroeste" },
    { region: "especiales", date: "6 dic 2026", city: "Kaohsiung, Taiwán", venue: "Estadio Nacional de Kaohsiung", note: "Asia Artist Awards 2026: Best Artist y triple corona de Wonyoung" },
    { region: "especiales", date: "11 dic 2026", city: "Estambul, Turquía", venue: "Turkcell Basketball Development Center", note: "Apertura de PUBG UNITED 2026 con 2,026 drones y estreno en vivo de Renegade" },
    { region: "especiales", date: "París y Seúl", city: "Moda, Vlogs y Fin de Año", venue: "Lacoste · Dior · AMI PARIS · KINTEX", note: "Vlogs parisinos de An Yu-jin y Wonyoung, campaña festiva de Gaeul y galas SBS y MBC" }
];

const yirMembersData = [
    {
        name: "An Yu-jin",
        handle: "@_yujin_an",
        solo: "Solo 2026: \"Force\"",
        image: "img/yujin-mma2026.jpg",
        imageAlt: "An Yu-jin de IVE en alfombra roja 2026",
        milestone: "Elegida \"Female Variety Idol\" en los Korea First Brand Awards tras brillar en Earth Arcade 3 y Crime Scene Zero; además cumple 5 años seguidos como MC del SBS Gayo Daejeon (con escenario especial de apertura en la edición 30th).",
        travel: "Documentó su viaje a París junto a Lacoste en un vlog lleno de estilo y compartió detrás de cámaras con Chanel Watches.",
        fun: "Hizo reír a DIVE combinando un look all-black con gafas de sol y pantuflas blancas peludas (\"shoooooooo\"), además del cómico instante viral por su parecido con Wonyoung en el ensayo de Renegade."
    },
    {
        name: "Gaeul",
        handle: "@fallingin__fall",
        solo: "Solo 2026: \"Odd\"",
        image: "img/gaeul-mma2026.jpg",
        imageAlt: "Gaeul de IVE en alfombra roja 2026",
        milestone: "Su primera canción con crédito lírico propio, \"Odd (GAEUL Solo)\", fue elegida por la revista británica NME entre las 50 mejores canciones de 2026, y volvió a firmar letra en \"CRUMBS\" del EP Looks Can Kill.",
        travel: "Protagonizó la cálida campaña navideña de AMI PARIS en la tienda insignia de Hannam en Seúl rodeada de árboles y chocolate caliente.",
        fun: "Conquistó Instagram con su original selfi reflejada en un televisor CRT retro y sus mensajes cercanos de invierno para DIVE."
    },
    {
        name: "Rei",
        handle: "@reinyourheart",
        solo: "Solo 2026: \"In Your Heart\"",
        image: "img/rei-mma2026.jpg",
        imageAlt: "Rei de IVE en alfombra roja 2026",
        milestone: "Su programa de YouTube \"Follow REI (따라해볼레이)\" superó la marca de los 100 episodios en 2026; además coescribió letra y rap en el sencillo principal \"Looks Can Kill\" e inauguró su cuenta oficial de TikTok.",
        travel: "Acompañó la gran conquista japonesa de IVE con \"LUCID DREAM\", Kyocera Dome Osaka, Tokyo Dome y el regreso a Tokio en diciembre.",
        fun: "Definió la estética visual en redes con su edición digital gamer \"PUBG time\", su visita con Leeseo a POP MART Gangnam y su frase japonesa de fin de año."
    },
    {
        name: "Jang Wonyoung",
        handle: "@for_everyoung10",
        solo: "Solo 2026: \"8\"",
        image: "img/wonyoung-mma2026.jpg",
        imageAlt: "Jang Wonyoung de IVE en alfombra roja 2026",
        milestone: "Completó marcas históricas de conducción en directo: 6.º año consecutivo como MC de los Asia Artist Awards (con triple corona personal) y 5.º año seguido al frente del Music Bank Global Festival in Japan.",
        travel: "Llevó a los fans tras bambalinas de su viaje a París con Dior en \"NYOUNG LOG\" y viajó a Kaohsiung junto a su hermana Jang Da-ah.",
        fun: "Enterneció a sus seguidores con sus postales \"Life4Cuts\" abrazando a Piglet y sus editoriales invernales junto a Bvlgari y UGG."
    },
    {
        name: "Liz",
        handle: "@liz.yeyo",
        solo: "Solo 2026: \"Unreal\"",
        image: "img/liz-mma2026.jpg",
        imageAlt: "Liz de IVE en alfombra roja 2026",
        milestone: "Ganó el premio \"Best OST\" en los Korea Grand Music Awards (KGMA), brilló en bandas sonoras como \"Tunnel\" (Spooky in Love) y \"Sold Out On You\", y sumó crédito como letrista en \"CRUMBS\" de Looks Can Kill.",
        travel: "Destacó vocalmente en los grandes recintos de SHOW WHAT I AM desde Oceanía y Norteamérica hasta los domos de Japón.",
        fun: "Se volvió inseparable de DIVE alternando fotos cálidas en cárdigan invernal, glamour de gala (\"Proceso\") y mensajes de buena suerte antes de la preventa de entradas."
    },
    {
        name: "Leeseo",
        handle: "@eeseooes",
        solo: "Solo 2026: \"Super ICY\"",
        image: "img/leeseo-mma2026.jpg",
        imageAlt: "Leeseo de IVE en alfombra roja 2026",
        milestone: "Tras completar su celebrada etapa como MC fija de Inkigayo, brilló en 2026 con su pista en solitario \"Super ICY\" y su evolución escénica a lo largo de 21 conciertos internacionales de gira.",
        travel: "Recorrió cuatro regiones del mundo con el sexteto, sumando grandes ovaciones desde el Kia Forum hasta Estambul y Tokio.",
        fun: "Protagonizó uno de los momentos más adorables de diciembre en POP MART Gangnam junto a Rei (\"Hay demasiadas cosas lindas\") y su selfi gamer de la era Renegade."
    }
];

const yirVideosData = [
    {
        tag: "Febrero 2026 · REVIVE+",
        title: "IVE - \"BANG BANG\" MV Oficial",
        desc: "El fenómeno Perfect All-Kill que conquistó el Daesang en MMA 2026 y la nominación al Grammy.",
        youtubeId: "9qkpcLK422o"
    },
    {
        tag: "Febrero 2026 · NME Top 50",
        title: "GAEUL - \"Odd\" Performance Video",
        desc: "La pista solista con letra de Gaeul elegida por NME entre las 50 mejores canciones del año.",
        youtubeId: "3-l7rpY1Fp0"
    },
    {
        tag: "Mayo 2026 · Japón",
        title: "IVE - \"LUCID DREAM\" MV Oficial",
        desc: "El cuarto EP japonés que entró al Top 20 anual de ventas de Billboard Japan.",
        youtubeId: "trlOTS4nKO4"
    },
    {
        tag: "Octubre 2026 · 5.º EP",
        title: "IVE - \"Looks Can Kill\" MV Oficial",
        desc: "Estética Girl Hero, sniper dance y selección en audio espacial Dolby Atmos.",
        youtubeId: "rsNhWkC4neE"
    },
    {
        tag: "Diciembre 2026 · PUBG",
        title: "THE SQUAD | IVE - \"Renegade\" MV",
        desc: "Colaboración global con Krafton, letra de Tablo y estreno en vivo en Estambul.",
        youtubeId: "Zsxo-9dW_2Y"
    },
    {
        tag: "Diciembre 2026 · 5.º Aniversario",
        title: "HAPPY IVE DAY · 5th Anniversary",
        desc: "Cartas \"From IVE to IVE\", risas y el anuncio del encore en el KSPO DOME.",
        youtubeId: "w364KYdm2bg"
    }
];

const yirPollDefaults = [
    { id: "revive-solos", label: "El lanzamiento de REVIVE+ con los 6 solos de estudio", votes: 44 },
    { id: "grammy-mma", label: "La nominación al Grammy 69 y el Daesang en MMA 2026", votes: 38 },
    { id: "tour-domes", label: "La gira SHOW WHAT I AM por domos y 8 arenas de Norteamérica", votes: 29 },
    { id: "lck-credits", label: "Looks Can Kill con letras de Rei, Gaeul y Liz (+ Zara Larsson)", votes: 24 },
    { id: "junji-pubg", label: "Los cruces inesperados: Junji Ito en JIGSAW y PUBG en Estambul", votes: 19 },
    { id: "variety-fun", label: "ARCH·IVE, los 100+ episodios de Follow REI y los momentos virales", votes: 21 }
];

document.addEventListener("DOMContentLoaded", () => {
    const isFileProtocol = window.location.protocol === "file:";

    // 1. Renderizado y filtros de la cronología 2026
    const timelineGrid = document.getElementById("yirTimelineGrid");
    const timelineFilters = document.getElementById("yirTimelineFilters");
    const renderTimeline = (filterKey) => {
        if (!timelineGrid) return;
        const list = filterKey === "all"
            ? yirTimelineData
            : yirTimelineData.filter((entry) => entry.category === filterKey);
        timelineGrid.innerHTML = list.map((entry) => `
            <article class="yir-month-card">
                <div class="yir-month-top">
                    <span class="yir-month-label">${entry.month}</span>
                    <span class="yir-cat-badge">${entry.categoryLabel}</span>
                </div>
                <h3>${entry.title}</h3>
                <p>${entry.summary}</p>
                <div class="yir-month-highlight">${entry.highlight}</div>
            </article>
        `).join("");
    };
    renderTimeline("all");

    if (timelineFilters) {
        timelineFilters.addEventListener("click", (event) => {
            const btn = event.target.closest("button[data-filter]");
            if (!btn) return;
            timelineFilters.querySelectorAll(".yir-filter-btn").forEach((el) => el.classList.remove("active"));
            btn.classList.add("active");
            renderTimeline(btn.getAttribute("data-filter"));
        });
    }

    // 2. Explorador interactivo de eras musicales 2026
    const eraTabs = document.getElementById("yirEraTabs");
    const eraStage = document.getElementById("yirEraStage");
    const renderEra = (eraId) => {
        if (!eraStage) return;
        const era = yirErasData.find((item) => item.id === eraId) || yirErasData[0];
        eraStage.innerHTML = `
            <div>
                <div class="yir-era-art">
                    <img src="${era.image}" alt="${era.imageAlt}" loading="lazy" decoding="async">
                </div>
                <div class="yir-era-meta">
                    ${era.meta.map((tag) => `<span class="yir-era-pill">${tag}</span>`).join("")}
                </div>
            </div>
            <div class="yir-era-copy">
                <h3>${era.title}</h3>
                <p>${era.description}</p>
                <div class="yir-track-grid">
                    ${era.tracks.map((track) => `
                        <div class="yir-track-item${track.featured ? " is-featured" : ""}">
                            <strong>${track.name}</strong>
                            <span>${track.note}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;
    };
    renderEra("revive");

    if (eraTabs) {
        eraTabs.addEventListener("click", (event) => {
            const btn = event.target.closest("button[data-era]");
            if (!btn) return;
            eraTabs.querySelectorAll(".yir-filter-btn").forEach((el) => el.classList.remove("active"));
            btn.classList.add("active");
            renderEra(btn.getAttribute("data-era"));
        });
    }

    // 3. Pasaporte mundial 2026 con filtro por región
    const tourGrid = document.getElementById("yirTourGrid");
    const tourFilters = document.getElementById("yirTourFilters");
    const renderTour = (regionKey) => {
        if (!tourGrid) return;
        const stops = regionKey === "all"
            ? yirTourStopsData
            : yirTourStopsData.filter((stop) => stop.region === regionKey);
        tourGrid.innerHTML = stops.map((stop) => `
            <article class="yir-stop-card">
                <span class="yir-stop-date">${stop.date}</span>
                <h3 class="yir-stop-city">${stop.city}</h3>
                <p class="yir-stop-venue">${stop.venue}</p>
                <div class="yir-stop-note">${stop.note}</div>
            </article>
        `).join("");
    };
    renderTour("all");

    if (tourFilters) {
        tourFilters.addEventListener("click", (event) => {
            const btn = event.target.closest("button[data-region]");
            if (!btn) return;
            tourFilters.querySelectorAll(".yir-filter-btn").forEach((el) => el.classList.remove("active"));
            btn.classList.add("active");
            renderTour(btn.getAttribute("data-region"));
        });
    }

    // 4. Tarjetas equilibradas de las seis integrantes
    const membersGrid = document.getElementById("yirMembersGrid");
    if (membersGrid) {
        membersGrid.innerHTML = yirMembersData.map((member) => `
            <article class="yir-member-card">
                <div class="yir-member-photo">
                    <img src="${member.image}" alt="${member.imageAlt}" loading="lazy" decoding="async">
                    <span class="yir-member-solo-badge">${member.solo}</span>
                </div>
                <div class="yir-member-body">
                    <div class="yir-member-head">
                        <h3>${member.name}</h3>
                        <span class="yir-member-handle">${member.handle}</span>
                    </div>
                    <ul class="yir-member-list">
                        <li><strong>Hito 2026:</strong> ${member.milestone}</li>
                        <li><strong>Viajes y escenarios:</strong> ${member.travel}</li>
                        <li><strong>Lado cercano y divertido:</strong> ${member.fun}</li>
                    </ul>
                </div>
            </article>
        `).join("");
    }

    // 5. Encuesta interactiva DIVE 2026 (con almacenamiento local)
    const pollHost = document.getElementById("yirPollOptions");
    const pollStatus = document.getElementById("yirPollStatus");
    const STORAGE_KEY = "dive_yir_2026_vote";
    let savedChoice = null;
    try {
        savedChoice = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
        savedChoice = null;
    }

    const renderPoll = () => {
        if (!pollHost) return;
        const counts = yirPollDefaults.map((opt) => ({
            ...opt,
            totalVotes: opt.votes + (savedChoice === opt.id ? 1 : 0)
        }));
        const sum = counts.reduce((acc, item) => acc + item.totalVotes, 0);

        pollHost.innerHTML = counts.map((opt) => {
            const pct = Math.round((opt.totalVotes / sum) * 100);
            const isPicked = savedChoice === opt.id;
            return `
                <button type="button" class="yir-poll-option${isPicked ? " is-picked" : ""}" data-vote="${opt.id}">
                    <span class="yir-poll-bar" style="width: ${savedChoice ? pct : 0}%"></span>
                    <span class="yir-poll-row">
                        <span>${opt.label}</span>
                        <span class="yir-poll-pct">${savedChoice ? pct + "%" : "Votar"}</span>
                    </span>
                </button>
            `;
        }).join("");

        if (pollStatus) {
            pollStatus.textContent = savedChoice
                ? `Voto registrado en este navegador · Total de referencia: ${sum} votos de DIVE.`
                : "Toca tu momento favorito de 2026 para ver cómo vota la comunidad.";
        }
    };
    renderPoll();

    if (pollHost) {
        pollHost.addEventListener("click", (event) => {
            const btn = event.target.closest("button[data-vote]");
            if (!btn) return;
            savedChoice = btn.getAttribute("data-vote");
            try {
                window.localStorage.setItem(STORAGE_KEY, savedChoice);
            } catch (err) {
                // Sin almacenamiento local disponible
            }
            renderPoll();
        });
    }

    // 6. Videoteca esencial 2026 (fachada ligera click-to-load)
    const videoGrid = document.getElementById("yirVideoGrid");
    if (videoGrid) {
        videoGrid.innerHTML = yirVideosData.map((vid, idx) => {
            const thumb = `https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`;
            const watchUrl = `https://www.youtube.com/watch?v=${vid.youtubeId}`;
            const mediaHtml = isFileProtocol
                ? `<a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="yir-video-facade" aria-label="Ver ${vid.title} en YouTube">
                        <img src="${thumb}" alt="Miniatura oficial de ${vid.title}" loading="lazy" decoding="async">
                        <span class="news-video-play-btn" aria-hidden="true">
                            <svg viewBox="0 0 68 48" width="58" height="40">
                                <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                                <path d="M45 24 27 14v20" fill="#ffffff"></path>
                            </svg>
                        </span>
                   </a>`
                : `<button type="button" class="yir-video-facade" data-yt-id="${vid.youtubeId}" data-yt-title="${vid.title}" aria-label="Reproducir ${vid.title}">
                        <img src="${thumb}" alt="Miniatura oficial de ${vid.title}" loading="lazy" decoding="async">
                        <span class="news-video-play-btn" aria-hidden="true">
                            <svg viewBox="0 0 68 48" width="58" height="40">
                                <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#ff0033"></path>
                                <path d="M45 24 27 14v20" fill="#ffffff"></path>
                            </svg>
                        </span>
                   </button>`;

            return `
                <article class="yir-video-card">
                    <div class="yir-video-host" id="yirVideoHost-${idx}">${mediaHtml}</div>
                    <div class="yir-video-info">
                        <span class="yir-video-tag">${vid.tag}</span>
                        <h3>${vid.title}</h3>
                        <p>${vid.desc}</p>
                    </div>
                </article>
            `;
        }).join("");

        if (!isFileProtocol) {
            videoGrid.addEventListener("click", (event) => {
                const btn = event.target.closest("button[data-yt-id]");
                if (!btn) return;
                const ytId = btn.getAttribute("data-yt-id");
                const ytTitle = btn.getAttribute("data-yt-title");
                const host = btn.parentElement;
                host.innerHTML = `
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0&autoplay=1"
                        title="${ytTitle}"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>
                `;
            });
        }
    }
});
