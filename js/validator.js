// Validador de registro y persistencia local de usuarios DIVE
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registerForm");
    const messageContainer = document.getElementById("messageContainer");
    const usersListEl = document.getElementById("registeredUsersList");

    if (!form || !messageContainer) {
        return;
    }

    const loadRegisteredUsers = () => {
        const raw = localStorage.getItem("iveRegisteredUsers");
        if (!raw) {
            return [];
        }
        try {
            return JSON.parse(raw);
        } catch (error) {
            return [];
        }
    };

    const renderUsersList = () => {
        if (!usersListEl) {
            return;
        }
        const users = loadRegisteredUsers();
        if (users.length === 0) {
            usersListEl.innerHTML = "<li>Sin registros locales aún. Sé el primero en unirte.</li>";
            return;
        }
        usersListEl.innerHTML = users
            .slice(0, 6)
            .map((user) => `<li><strong>${user.username}</strong> (Bias: ${user.favoriteMember})</li>`)
            .join("");
    };

    const showFeedback = (text, statusClass) => {
        messageContainer.textContent = text;
        messageContainer.className = "form-message visible " + statusClass;
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const favoriteMember = document.getElementById("favoriteMember").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const hasDigit = /\d/.test(password);

        if (username.length < 3) {
            showFeedback("Error: El nombre de usuario debe contener al menos 3 caracteres.", "error");
            return;
        }

        if (!emailPattern.test(email)) {
            showFeedback("Error: Ingresa un correo electrónico con formato válido.", "error");
            return;
        }

        if (!favoriteMember) {
            showFeedback("Error: Selecciona tu integrante favorita (bias).", "error");
            return;
        }

        if (password.length < 8 || !hasDigit) {
            showFeedback("Error: La contraseña debe tener mínimo 8 caracteres e incluir al menos un número.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showFeedback("Error: Las contraseñas no coinciden.", "error");
            return;
        }

        const users = loadRegisteredUsers();
        const duplicate = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
        if (duplicate) {
            showFeedback("Error: Ese correo electrónico ya se encuentra registrado en este navegador.", "error");
            return;
        }

        const newUser = { username, email, favoriteMember };
        users.unshift(newUser);
        localStorage.setItem("iveRegisteredUsers", JSON.stringify(users));
        localStorage.setItem("iveActiveUser", JSON.stringify(newUser));
        window.dispatchEvent(new Event("iveUserUpdated"));

        showFeedback("¡Registro exitoso! Bienvenido a DiVE Community Portal, " + username + " (" + favoriteMember + ").", "success");
        form.reset();
        renderUsersList();
    });

    renderUsersList();
});
