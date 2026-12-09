// Datos y renderizado del modulo Conoce a las Integrantes
const iveMembersData = [
    {
        id: "yujin",
        name: "An Yu-jin",
        hangul: "안유진",
        role: "Líder · Vocalista · Bailarina",
        categories: ["lider", "vocal", "baile"],
        birthDate: "1 de septiembre de 2003",
        nationality: "Corea del Sur (Daejeon)",
        instagram: "_yujin_an",
        photo: "img/yujin-mma2026.jpg",
        bio: "Líder de IVE, reconocida por su voz estable en directo, fuerte presencia en el escenario y su trabajo como presentadora y figura en programas de variedades.",
        iconicMoments: [
            "Su discurso al recibir el Daesang a Canción del Año en los MAMA y MMA 2022.",
            "Su nota alta en vivo durante las presentaciones de \"I AM\" en la gira Show What I Have.",
            "Su participación en Earth Arcade, donde mostró su lado más divertido frente al público."
        ]
    },
    {
        id: "gaeul",
        name: "Gaeul",
        hangul: "가을",
        role: "Rapera Principal · Bailarina Principal",
        categories: ["rap", "baile"],
        birthDate: "24 de septiembre de 2002",
        nationality: "Corea del Sur (Incheon)",
        instagram: "fallingin__fall",
        photo: "img/gaeul-mma2026.jpg",
        bio: "Integrante mayor del grupo y referente en baile. Destaca por la limpieza de sus coreografías, su estilo de rap y el apoyo constante a sus compañeras.",
        iconicMoments: [
            "Su verso de rap en \"After LIKE\" que se volvió viral junto al apodo \"Gaeul Sunbae\".",
            "Su cambio de look a cabello corto rubio en la era After LIKE y sus presentaciones de fin de año.",
            "Sus solos de baile durante los conciertos en el Tokyo Dome."
        ]
    },
    {
        id: "rei",
        name: "Rei",
        hangul: "레이",
        role: "Rapera · Vocalista",
        categories: ["rap", "vocal"],
        birthDate: "3 de febrero de 2004",
        nationality: "Japón (Nagoya)",
        instagram: "reinyourheart",
        photo: "img/rei-mma2026.jpg",
        bio: "Primera artista japonesa de Starship Entertainment. Combina un timbre vocal suave con un rap marcado y suele imponer tendencias de estilo entre el fandom.",
        iconicMoments: [
            "Popularizó la pose \"Gyaru Peace\", que se volvió tendencia en toda la industria del K-Pop.",
            "Escribió letras de rap en canciones como \"ROYAL\", \"After LIKE\" y \"Kitsch\".",
            "El cariño con el que conecta con los fans en su programa propio Follow Rei."
        ]
    },
    {
        id: "wonyoung",
        name: "Jang Wonyoung",
        hangul: "장원영",
        role: "Vocalista · Centro · Visual",
        categories: ["vocal"],
        birthDate: "31 de agosto de 2004",
        nationality: "Corea del Sur (Seúl)",
        instagram: "for_everyoung10",
        photo: "img/wonyoung-mma2026.jpg",
        bio: "Referente de moda y cultura pop en la cuarta generación del K-Pop. También participa como letrista en varios temas del grupo y promueve una actitud optimista muy seguida por los fans.",
        iconicMoments: [
            "La frase \"Lucky Vicky\", que se convirtió en un fenómeno de mentalidad positiva en redes.",
            "El giro conocido como \"Wonyoung Turn\" en la gira mundial, compartido millones de veces.",
            "Su trabajo como letrista en canciones como \"Mine\", \"Shine With Me\", \"OTT\" y \"Blue Heart\"."
        ]
    },
    {
        id: "liz",
        name: "Liz",
        hangul: "리즈",
        role: "Vocalista Principal",
        categories: ["vocal"],
        birthDate: "21 de noviembre de 2004",
        nationality: "Corea del Sur (Isla de Jeju)",
        instagram: "liz.yeyo",
        photo: "img/liz-mma2026.jpg",
        bio: "Vocalista principal de IVE, conocida por su tono claro y emotivo, su control en vivo y su personalidad cercana frente a las cámaras.",
        iconicMoments: [
            "Su línea de apertura en \"ELEVEN\", que marcó el sonido del grupo desde el debut.",
            "Sus presentaciones en vivo en Lollapalooza y programas musicales, elogiadas por su técnica vocal.",
            "Su participación en el sencillo \"NOBODY\" y su presentación en los MAMA Awards."
        ]
    },
    {
        id: "leeseo",
        name: "Leeseo",
        hangul: "이서",
        role: "Vocalista · Bailarina · Maknae",
        categories: ["vocal", "baile"],
        birthDate: "21 de febrero de 2007",
        nationality: "Corea del Sur (Seúl)",
        instagram: "eeseooes",
        photo: "img/leeseo-mma2026.jpg",
        bio: "Integrante más joven (maknae) del grupo. Desde su debut a los 14 años ha destacado por su soltura en el escenario, expresividad y crecimiento vocal.",
        iconicMoments: [
            "Su parte en el puente de \"LOVE DIVE\" con la frase \"Narcissistic, my god I love it\".",
            "Su etapa como presentadora oficial (MC) del programa musical Inkigayo.",
            "Su evolución de concepto desde la era \"HEYA\" hasta los lanzamientos recientes del grupo."
        ]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const homeMembersGrid = document.getElementById("homeMembersGrid");
    const fullMembersGrid = document.getElementById("fullMembersGrid");
    const filterContainer = document.getElementById("memberFilters");
    const modal = document.getElementById("memberModal");
    const closeModalBtn = document.getElementById("closeMemberModal");

    const buildHomeCard = (member) => {
        const card = document.createElement("article");
        card.className = "roster-card";
        card.setAttribute("data-member-card", member.id);
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Abrir perfil completo de ${member.name}`);
        const igUrl = `https://www.instagram.com/${member.instagram}/`;
        const primaryRole = member.role.split("·")[0].trim();
        card.innerHTML = `
            <div class="roster-photo-wrap">
                <img src="${member.photo}" alt="Retrato de ${member.name} en los MMA 2026" loading="lazy" decoding="async">
            </div>
            <div class="roster-body">
                <span class="roster-role">${primaryRole}</span>
                <h3>${member.name} <span class="roster-hangul">${member.hangul}</span></h3>
                <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="roster-ig-link">@${member.instagram} ↗</a>
            </div>
        `;
        return card;
    };

    const buildFullCard = (member) => {
        const card = document.createElement("article");
        card.className = "member-card";
        card.id = member.id;
        card.setAttribute("data-member-card", member.id);
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Abrir perfil completo e Instagram de ${member.name}`);
        const igUrl = `https://www.instagram.com/${member.instagram}/`;
        const momentsHtml = member.iconicMoments
            .map((moment) => `<li>${moment}</li>`)
            .join("");

        card.innerHTML = `
            <div class="member-photo-wrap">
                <img src="${member.photo}" alt="Fotografía oficial de ${member.name}" loading="lazy" decoding="async">
                <span class="member-role-badge">${member.role}</span>
            </div>
            <div class="member-body">
                <div class="member-top">
                    <h3>${member.name}</h3>
                    <span class="member-hangul">${member.hangul}</span>
                </div>
                <p class="member-meta">${member.birthDate} · ${member.nationality}</p>
                <p class="member-bio">${member.bio}</p>
                <div class="iconic-box">
                    <h4>Momentos Más Icónicos</h4>
                    <ul>${momentsHtml}</ul>
                </div>
                <div class="member-actions">
                    <button type="button" class="btn btn-primary btn-sm" data-member-id="${member.id}">Ver ficha e Instagram</button>
                    <a href="${igUrl}" target="_blank" rel="noopener noreferrer" class="member-ig-link">@${member.instagram} ↗</a>
                </div>
            </div>
        `;
        return card;
    };

    const openMemberModal = (memberId) => {
        const member = iveMembersData.find((item) => item.id === memberId);
        if (!member || !modal) {
            return;
        }
        const igUrl = `https://www.instagram.com/${member.instagram}/`;
        const igEmbedUrl = `https://www.instagram.com/${member.instagram}/embed`;

        document.getElementById("modalMemberPhoto").src = member.photo;
        document.getElementById("modalMemberPhoto").alt = "Fotografía de " + member.name;
        document.getElementById("modalMemberRole").textContent = member.role;
        document.getElementById("modalMemberName").textContent = `${member.name} (${member.hangul})`;
        document.getElementById("modalMemberMeta").textContent = `${member.birthDate} · ${member.nationality}`;
        document.getElementById("modalMemberBio").textContent = member.bio;

        const momentsList = document.getElementById("modalMemberMoments");
        momentsList.innerHTML = member.iconicMoments.map((m) => `<li>${m}</li>`).join("");

        const igAvatar = document.getElementById("modalIgAvatar");
        const igHandle = document.getElementById("modalIgHandle");
        const igSubtitle = document.getElementById("modalIgSubtitle");
        const igFollowBtn = document.getElementById("modalIgFollowBtn");
        const igIframe = document.getElementById("modalIgIframe");
        const igDirectLink = document.getElementById("modalIgDirectLink");

        if (igAvatar) {
            igAvatar.src = member.photo;
            igAvatar.alt = "Avatar oficial de " + member.name;
        }
        if (igHandle) {
            igHandle.textContent = "@" + member.instagram;
        }
        if (igSubtitle) {
            igSubtitle.textContent = `${member.name} · Instagram Oficial (IVE)`;
        }
        if (igFollowBtn) {
            igFollowBtn.href = igUrl;
        }
        if (igIframe) {
            igIframe.src = igEmbedUrl;
            igIframe.title = `Visualizador oficial de Instagram de @${member.instagram}`;
        }
        if (igDirectLink) {
            igDirectLink.href = igUrl;
            igDirectLink.textContent = `instagram.com/${member.instagram}`;
        }

        modal.classList.add("open");
    };

    const closeMemberModal = () => {
        if (modal) {
            modal.classList.remove("open");
            const igIframe = document.getElementById("modalIgIframe");
            if (igIframe) {
                igIframe.src = "about:blank";
            }
        }
    };

    const renderFullMembers = (filterKey) => {
        if (!fullMembersGrid) {
            return;
        }
        fullMembersGrid.innerHTML = "";
        const filtered = filterKey === "all"
            ? iveMembersData
            : iveMembersData.filter((m) => m.categories.includes(filterKey));

        filtered.forEach((member) => {
            fullMembersGrid.appendChild(buildFullCard(member));
        });
    };

    if (homeMembersGrid) {
        iveMembersData.forEach((member) => {
            homeMembersGrid.appendChild(buildHomeCard(member));
        });

        homeMembersGrid.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                return;
            }
            const card = event.target.closest("[data-member-card]");
            if (card) {
                window.location.href = `members.html#${card.getAttribute("data-member-card")}`;
            }
        });

        homeMembersGrid.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") {
                return;
            }
            const card = event.target.closest("[data-member-card]");
            if (card && event.target === card) {
                event.preventDefault();
                window.location.href = `members.html#${card.getAttribute("data-member-card")}`;
            }
        });
    }

    if (fullMembersGrid) {
        renderFullMembers("all");

        fullMembersGrid.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                return;
            }
            const btn = event.target.closest("button[data-member-id]");
            if (btn) {
                openMemberModal(btn.getAttribute("data-member-id"));
                return;
            }
            const card = event.target.closest("[data-member-card]");
            if (card) {
                openMemberModal(card.getAttribute("data-member-card"));
            }
        });

        fullMembersGrid.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") {
                return;
            }
            const card = event.target.closest("[data-member-card]");
            if (card && event.target === card) {
                event.preventDefault();
                openMemberModal(card.getAttribute("data-member-card"));
            }
        });
    }

    if (filterContainer) {
        filterContainer.addEventListener("click", (event) => {
            const chip = event.target.closest("button[data-filter]");
            if (!chip) {
                return;
            }
            filterContainer.querySelectorAll(".filter-chip").forEach((el) => el.classList.remove("active"));
            chip.classList.add("active");
            renderFullMembers(chip.getAttribute("data-filter"));
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeMemberModal);
    }

    if (modal) {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                closeMemberModal();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && modal.classList.contains("open")) {
                closeMemberModal();
            }
        });
    }

    if (fullMembersGrid && window.location.hash) {
        const targetMemberId = window.location.hash.replace("#", "").trim();
        if (iveMembersData.some((item) => item.id === targetMemberId)) {
            openMemberModal(targetMemberId);
        }
    }
});
