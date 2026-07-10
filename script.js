const music = document.getElementById("music");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");

const openButton = document.getElementById("openButton");
const musicButton = document.getElementById("musicButton");
const downloadButton = document.getElementById("downloadButton");
const toast = document.getElementById("toast");

const whatsappButton = document.querySelector(".whatsapp");
const mapsButton = document.querySelector(".maps");
const giftButton = document.querySelector(".gift");

/*
|--------------------------------------------------------------------------
| Enlaces
|--------------------------------------------------------------------------
*/

whatsappButton.href =
    "https://wa.me/56979463819?text=Hola%20😊%20Confirmo%20mi%20asistencia%20al%20matrimonio.";

mapsButton.href =
    "https://ul.waze.com/ul?ll=-33.43784%2C-70.64082&navigate=yes&zoom=17";

/*
|--------------------------------------------------------------------------
| Datos bancarios
|--------------------------------------------------------------------------
*/

const bankDetails = `
Banco: BCI
Tipo de cuenta: Cuenta corriente
Número de cuenta: 70363005
Titular: Pilar Carrasco Muñoz
RUT: 15.467.935-9
`.trim();

/*
|--------------------------------------------------------------------------
| Abrir invitación
|--------------------------------------------------------------------------
*/

openButton.addEventListener("click", async () => {
    cover.style.display = "none";
    invitation.style.display = "block";

    musicButton.style.display = "flex";
    downloadButton.style.display = "flex";

    requestAnimationFrame(() => {
        invitation.classList.add("visible");
    });

    try {
        await music.play();
        updateMusicButton(true);
    } catch (error) {
        console.warn(
            "El navegador no permitió reproducir la música:",
            error
        );

        updateMusicButton(false);
    }
});

/*
|--------------------------------------------------------------------------
| Copiar datos bancarios
|--------------------------------------------------------------------------
*/

giftButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(bankDetails);

        showToast("Datos copiados ✓");
    } catch (error) {
        console.error(
            "No se pudieron copiar los datos con Clipboard API:",
            error
        );

        fallbackCopy(bankDetails);
    }
});

function fallbackCopy(text) {
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();

    try {
        document.execCommand("copy");
        showToast("Datos copiados ✓");
    } catch (error) {
        console.error("No fue posible copiar los datos:", error);
        showToast("No se pudieron copiar los datos");
    }

    textarea.remove();
}

/*
|--------------------------------------------------------------------------
| Toast
|--------------------------------------------------------------------------
*/

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

/*
|--------------------------------------------------------------------------
| Música
|--------------------------------------------------------------------------
*/

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            updateMusicButton(true);
        } catch (error) {
            console.error(
                "No fue posible reproducir la música:",
                error
            );
        }
    } else {
        music.pause();
        updateMusicButton(false);
    }
});

music.addEventListener("play", () => {
    updateMusicButton(true);
});

music.addEventListener("pause", () => {
    updateMusicButton(false);
});

function updateMusicButton(isPlaying) {
    if (isPlaying) {
        musicButton.textContent = "Ⅱ";
        musicButton.setAttribute(
            "aria-label",
            "Pausar música"
        );
    } else {
        musicButton.textContent = "▶";
        musicButton.setAttribute(
            "aria-label",
            "Reproducir música"
        );
    }
}

/*
|--------------------------------------------------------------------------
| Descargar invitación
|--------------------------------------------------------------------------
*/

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");

    link.href = "assets/invitacion.png";
    link.download = "Invitacion_Pilar_Raul.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    showToast("Descargando invitación");
});