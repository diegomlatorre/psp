// Foro comunitario DiVE con persistencia en localStorage
const defaultForumPosts = [
    {
        id: "post-1",
        author: "DiveBogota",
        category: "Conciertos y Premios",
        title: "IVE en los MAMA Awards",
        body: "Qué buena presentación tuvieron las seis integrantes. Los arreglos en vivo y el vestuario estuvieron muy bien logrados. ¿Cuál fue su parte favorita?",
        date: "2026-11-20",
        likes: 24,
        comments: [
            { author: "LizVocalFan", text: "Las notas altas de Liz y Yujin en directo estuvieron increíbles." },
            { author: "ReiGyaru", text: "Me encantó la química de las seis al recibir el trofeo juntas." }
        ]
    },
    {
        id: "post-2",
        author: "LuckyVickyCO",
        category: "Música y Radio",
        title: "¿Qué canción de IVE ponen primero en la radio?",
        body: "LOVE DIVE es un clásico, pero últimamente no paro de escuchar I AM y el EP Looks Can Kill. ¿Cuál recomiendan para empezar la playlist?",
        date: "2026-11-22",
        likes: 19,
        comments: [
            { author: "GaeulSunbae", text: "After LIKE siempre sube el ánimo de una vez." }
        ]
    },
    {
        id: "post-3",
        author: "OT6Forever",
        category: "Integrantes",
        title: "Momentos favoritos de la gira Show What I Have",
        body: "Desde el Wonyoung Turn hasta los solos de baile de Gaeul y la energía de Leeseo con el público, cada concierto dejó muy buenos recuerdos.",
        date: "2026-11-23",
        likes: 31,
        comments: []
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const postsContainer = document.getElementById("forumPostsContainer");
    const newPostForm = document.getElementById("newPostForm");
    if (!postsContainer || !newPostForm) {
        return;
    }

    const authorInput = document.getElementById("postAuthor");
    const categoryInput = document.getElementById("postCategory");
    const titleInput = document.getElementById("postTitle");
    const bodyInput = document.getElementById("postBody");
    const forumMessage = document.getElementById("forumMessage");
    const categoryFilters = document.getElementById("forumCategoryFilters");
    const searchInput = document.getElementById("forumSearchInput");

    let selectedCategory = "Todas";
    let searchQuery = "";

    const loadPosts = () => {
        const stored = localStorage.getItem("iveForumPosts");
        if (!stored) {
            localStorage.setItem("iveForumPosts", JSON.stringify(defaultForumPosts));
            return defaultForumPosts.slice();
        }
        try {
            return JSON.parse(stored);
        } catch (error) {
            return defaultForumPosts.slice();
        }
    };

    const savePosts = (posts) => {
        localStorage.setItem("iveForumPosts", JSON.stringify(posts));
    };

    let posts = loadPosts();

    const prefillLoggedAuthor = () => {
        const savedUserRaw = localStorage.getItem("iveActiveUser");
        if (!savedUserRaw) {
            return;
        }
        try {
            const user = JSON.parse(savedUserRaw);
            if (user && user.username && !authorInput.value) {
                authorInput.value = user.username;
            }
        } catch (error) {
            // Ignora JSON inválido en localStorage
        }
    };

    const showForumFeedback = (text, type) => {
        forumMessage.textContent = text;
        forumMessage.className = "form-message visible " + type;
    };

    const escapeHtml = (value) => {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    };

    const renderPosts = () => {
        postsContainer.innerHTML = "";
        const filtered = posts.filter((post) => {
            const matchesCategory = selectedCategory === "Todas" || post.category === selectedCategory;
            const query = searchQuery.trim().toLowerCase();
            const matchesSearch = !query
                || post.title.toLowerCase().includes(query)
                || post.body.toLowerCase().includes(query)
                || post.author.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            postsContainer.innerHTML = "<article class=\"panel-card\"><p>No hay publicaciones que coincidan con tu filtro. ¡Anímate a crear el primer tema!</p></article>";
            return;
        }

        filtered.forEach((post) => {
            const article = document.createElement("article");
            article.className = "forum-post";
            const commentsHtml = post.comments
                .map((comment) => `<div class="forum-comment-item"><strong>${escapeHtml(comment.author)}:</strong> ${escapeHtml(comment.text)}</div>`)
                .join("");

            article.innerHTML = `
                <div class="forum-post-header">
                    <span class="forum-tag">${escapeHtml(post.category)}</span>
                    <small style="color: var(--color-muted);">Publicado por <strong>${escapeHtml(post.author)}</strong> · ${escapeHtml(post.date)}</small>
                </div>
                <h3>${escapeHtml(post.title)}</h3>
                <p style="margin: 0;">${escapeHtml(post.body)}</p>
                <div class="forum-post-footer">
                    <button type="button" class="btn btn-outline-dark btn-sm" data-like-id="${post.id}">♥ Me gusta (${post.likes})</button>
                    <small style="color: var(--color-muted);">${post.comments.length} comentarios</small>
                </div>
                <div class="forum-comments">
                    ${commentsHtml}
                    <form class="comment-inline-form" data-comment-form="${post.id}">
                        <input type="text" placeholder="Añade un comentario..." aria-label="Añadir comentario" required>
                        <button type="submit" class="btn btn-primary btn-sm">Responder</button>
                    </form>
                </div>
            `;
            postsContainer.appendChild(article);
        });
    };

    newPostForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const author = authorInput.value.trim();
        const category = categoryInput.value;
        const title = titleInput.value.trim();
        const body = bodyInput.value.trim();

        if (author.length < 2 || title.length < 5 || body.length < 10) {
            showForumFeedback("Error: Completa tu nombre, un título (mín. 5 caracteres) y un mensaje (mín. 10 caracteres).", "error");
            return;
        }

        const today = new Date().toISOString().slice(0, 10);
        const created = {
            id: "post-" + Date.now(),
            author,
            category,
            title,
            body,
            date: today,
            likes: 1,
            comments: []
        };

        posts.unshift(created);
        savePosts(posts);
        renderPosts();
        titleInput.value = "";
        bodyInput.value = "";
        showForumFeedback("¡Tema publicado exitosamente en el Foro DIVE!", "success");
    });

    postsContainer.addEventListener("click", (event) => {
        const likeBtn = event.target.closest("button[data-like-id]");
        if (!likeBtn) {
            return;
        }
        const postId = likeBtn.getAttribute("data-like-id");
        const target = posts.find((item) => item.id === postId);
        if (target) {
            target.likes += 1;
            savePosts(posts);
            renderPosts();
        }
    });

    postsContainer.addEventListener("submit", (event) => {
        const form = event.target.closest("form[data-comment-form]");
        if (!form) {
            return;
        }
        event.preventDefault();
        const input = form.querySelector("input");
        const text = input ? input.value.trim() : "";
        if (text.length < 2) {
            return;
        }
        const postId = form.getAttribute("data-comment-form");
        const target = posts.find((item) => item.id === postId);
        if (target) {
            const commenter = authorInput.value.trim() || "Fan DIVE";
            target.comments.push({ author: commenter, text });
            savePosts(posts);
            renderPosts();
        }
    });

    categoryFilters.addEventListener("click", (event) => {
        const chip = event.target.closest("button[data-category]");
        if (!chip) {
            return;
        }
        categoryFilters.querySelectorAll(".filter-chip").forEach((btn) => btn.classList.remove("active"));
        chip.classList.add("active");
        selectedCategory = chip.getAttribute("data-category");
        renderPosts();
    });

    searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        renderPosts();
    });

    prefillLoggedAuthor();
    renderPosts();
});
