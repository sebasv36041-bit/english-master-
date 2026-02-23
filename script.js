// Esperar que cargue todo el documento
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 1️⃣ Scroll suave
    // =========================
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const section = document.querySelector(this.getAttribute("href"));
            section.scrollIntoView({
                behavior: "smooth"
            });
        });
    });


    // =========================
    // 2️⃣ Validación del formulario
    // =========================
    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = form.querySelector("input[type='text']").value.trim();
        const correo = form.querySelector("input[type='email']").value.trim();

        if (nombre === "" || correo === "") {
            alert("Por favor completa todos los campos.");
            return;
        }

        if (!correo.includes("@") || !correo.includes(".")) {
            alert("Ingresa un correo válido.");
            return;
        }

        alert("¡Gracias por registrarte en English Master! 🎉");
        form.reset();
    });


    // =========================
    // 3️⃣ Animación al hacer scroll
    // =========================
    const cards = document.querySelectorAll(".card");

    const mostrarCards = () => {
        const trigger = window.innerHeight * 0.8;

        cards.forEach(card => {
            const top = card.getBoundingClientRect().top;

            if (top < trigger) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    };

    // Estado inicial oculto
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 0.6s ease";
    });

    window.addEventListener("scroll", mostrarCards);
    mostrarCards();


    // =========================
    // 4️⃣ Mensaje dinámico de bienvenida
    // =========================
    const hero = document.querySelector(".hero h1");

    setTimeout(() => {
        hero.textContent = "¡Tu futuro comienza aprendiendo inglés!";
    }, 4000);

});
