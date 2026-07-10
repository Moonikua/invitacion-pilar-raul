const music = document.getElementById("music");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openButton");

const giftModal = document.getElementById("giftModal");
const closeButton = document.getElementById("close");
const copyButton = document.getElementById("copy");
const musicButton = document.getElementById("musicButton");

const whatsappButton = document.querySelector(".whatsapp");
const mapsButton = document.querySelector(".maps");
const giftButton = document.querySelector(".gift");

// Enlace de confirmación por WhatsApp
whatsappButton.href =
    "https://wa.me/56979463819?text=Hola%20😊%20Confirmo%20mi%20asistencia%20al%20matrimonio.";

whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";

// Enlace de ubicación en Waze
mapsButton.href =
    "https://ul.waze.com/ul?ll=-39.23591795%2C-72.67251134&navigate=yes&zoom=17&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location";

mapsButton.target = "_blank";
mapsButton.rel = "noopener noreferrer";

// Abrir la invitación y comenzar la música
openButton.addEventListener("click", async () => {
    cover.style.display = "none";
    invitation.style.display = "block";

    // Permite que el navegador renderice el elemento antes del fade
    requestAnimationFrame(() => {
        invitation.classList.add("visible");
    });

    try {
        await music.play();
        musicButton.textContent = "⏸";
        musicButton.setAttribute("aria-label", "Pausar música");
    } catch (error) {
        console.warn("El navegador no permitió reproducir la música:", error);
        musicButton.textContent = "▶";
        musicButton.setAttribute("aria-label", "Reproducir música");
    }
});

// Abrir modal de datos bancarios
giftButton.addEventListener("click", () => {
    giftModal.style.display = "flex";
});

// Cerrar modal
closeButton.addEventListener("click", () => {
    giftModal.style.display = "none";
});

// Cerrar modal tocando fuera de la tarjeta
giftModal.addEventListener("click", (event) => {
    if (event.target === giftModal) {
        giftModal.style.display = "none";
    }
});

// Cerrar modal con la tecla Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        giftModal.style.display = "none";
    }
});

// Datos bancarios
const bankDetails = `
Banco: BCI
Tipo de cuenta: Cuenta Corriente
Número de cuenta: 70363005
Titular: Pilar Carrasco Muñoz
RUT: 15.467.935-9
Correo: Valdesvillaseca@gmail.com
`.trim();

// Copiar datos bancarios
copyButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(bankDetails);

        copyButton.textContent = "Datos copiados ✓";

        setTimeout(() => {
            copyButton.textContent = "Copiar datos";
        }, 2000);
    } catch (error) {
        console.error("No fue posible copiar los datos:", error);
        alert("No se pudieron copiar los datos automáticamente.");
    }
});

// Reproducir o pausar música
musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "⏸";
            musicButton.setAttribute("aria-label", "Pausar música");
        } catch (error) {
            console.error("No fue posible reproducir la música:", error);
        }
    } else {
        music.pause();
        musicButton.textContent = "▶";
        musicButton.setAttribute("aria-label", "Reproducir música");
    }
});

// Actualizar el botón cuando la música termina o se pausa
music.addEventListener("pause", () => {
    musicButton.textContent = "▶";
    musicButton.setAttribute("aria-label", "Reproducir música");
});

music.addEventListener("play", () => {
    musicButton.textContent = "⏸";
    musicButton.setAttribute("aria-label", "Pausar música");
});

const downloadButton = document.getElementById("downloadButton");

downloadButton.addEventListener("click", () => {

    const link = document.createElement("a");

    link.href = "assets/invitacion.png";

    link.download = "Invitacion_Pilar_Raul.png";

    link.click();

});