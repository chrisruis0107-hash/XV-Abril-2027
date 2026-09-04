// ===========================
// BOTÓN DE MÚSICA
// ===========================

const boton = document.getElementById("btnMusica");
const musica = document.getElementById("musica");

let reproduciendo = false;

boton.addEventListener("click", () => {

    if (!reproduciendo) {

        musica.play();
        boton.textContent = "⏸ Pausar música";
        reproduciendo = true;

    } else {

        musica.pause();
        boton.textContent = "▶ Reproducir música";
        reproduciendo = false;

    }

});

// ===========================
// CUENTA REGRESIVA
// ===========================

const fechaEvento = new Date("2027-04-24T18:00:00");

function actualizarContador() {

    const ahora = new Date();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {

        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";

        return;

    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;

}

actualizarContador();

setInterval(actualizarContador, 1000);

// ===========================
// PANTALLA DE BIENVENIDA
// ===========================

const bienvenida = document.getElementById("bienvenida");
const btnEntrar = document.getElementById("btnEntrar");
const tarjeta = document.querySelector(".tarjeta");

btnEntrar.addEventListener("click", () => {

    tarjeta.classList.add("abierta");

    setTimeout(() => {

        bienvenida.style.opacity = "0";

    }, 600);

    setTimeout(() => {

        bienvenida.style.display = "none";

    }, 1400);

});

// ===========================
// AOS
// ===========================

AOS.init({

    duration: 1000,

    once: true,

    easing: "ease-out"

});

// ===========================
// GLIGHTBOX
// ===========================

const lightbox = GLightbox({

    selector: ".galeria-item",

    touchNavigation: true,

    loop: true,

    zoomable: true

});
// ===========================
// DESTELLOS DORADOS
// ===========================

const sparkleContainer = document.getElementById("sparkles");

function crearDestello(){

    const estrella = document.createElement("span");

    estrella.classList.add("sparkle");

    estrella.style.left = Math.random()*100+"vw";

    estrella.style.top = Math.random()*100+"vh";

    estrella.style.animationDuration=(2+Math.random()*4)+"s";

    estrella.style.animationDelay=Math.random()+"s";

    sparkleContainer.appendChild(estrella);

    setTimeout(()=>{

        estrella.remove();

    },6000);

}

setInterval(crearDestello,350);

// ===========================
// BOTÓN FLOTANTE DE MÚSICA
// ===========================

document.addEventListener("DOMContentLoaded", () => {

    const musicFloat = document.getElementById("musicFloat");

    if (!musicFloat) return;

    musicFloat.addEventListener("click", () => {

        if (musica.paused) {

            musica.play();

            boton.textContent = "⏸ Pausar música";

            musicFloat.textContent = "🎵";

        } else {

            musica.pause();

            boton.textContent = "▶ Reproducir música";

            musicFloat.textContent = "🔇";

        }

    });

    musica.addEventListener("play", () => {

        musicFloat.classList.add("playing");

    });

    musica.addEventListener("pause", () => {

        musicFloat.classList.remove("playing");

    });

});

