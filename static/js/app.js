/*
==========================================
DIGITAL GIFT PRO
Archivo principal
Versión 1.0
==========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    initializeGift();

});


//==========================================
// INICIALIZAR APLICACIÓN
//==========================================

function initializeGift() {

    loadGeneralInformation();

    loadCover();

    loadLetter();

    loadEnding();

    loadMusic();

    hideLoader();

}


//==========================================
// INFORMACIÓN GENERAL
//==========================================

function loadGeneralInformation() {

    setText("giftTitle", gift.title);

    setText("giftSubtitle", gift.subtitle);

    setText("footerText",
        `Hecho con ❤️ por ${gift.from}`);

}


//==========================================
// PORTADA
//==========================================

function loadCover() {

    const hero = document.getElementById("hero");

    hero.style.backgroundImage = `url('${gift.cover}')`;

    hero.style.backgroundSize = "cover";

    hero.style.backgroundPosition = "center";

}


//==========================================
// CARTA
//==========================================

function loadLetter() {

    setText("giftMessage", gift.letter);

}


//==========================================
// MENSAJE FINAL
//==========================================

function loadEnding() {

    setText("endingTitle", gift.endingTitle);

    setText("endingMessage", gift.endingMessage);

}


//==========================================
// MÚSICA
//==========================================

function loadMusic() {

    const music = document.getElementById("backgroundMusic");

    music.src = gift.music;

}


//==========================================
// LOADER
//==========================================

function hideLoader() {

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 1200);

    });

}


//==========================================
// BOTÓN ABRIR REGALO
//==========================================

const openGiftButton = document.getElementById("openGift");

openGiftButton.addEventListener("click", () => {

    const music = document.getElementById("backgroundMusic");

    if (gift.effects.autoplayMusic) {

       playMusic();

    }

    document.getElementById("letter")
        .scrollIntoView({

            behavior: "smooth"

        });

});


//==========================================
// FUNCIÓN AUXILIAR
//==========================================

function setText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}