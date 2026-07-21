/*
==========================================
DIGITAL GIFT PRO
music.js
Versión 1.0
==========================================
*/

let musicPlayer = null;


/*=========================================
INICIALIZAR MÚSICA
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    musicPlayer = document.getElementById("backgroundMusic");

    if (!musicPlayer) return;

    musicPlayer.src = gift.music;

    musicPlayer.volume = 0.5;

    musicPlayer.loop = true;

});



/*=========================================
REPRODUCIR
=========================================*/

function playMusic() {

    if (!musicPlayer) return;

    musicPlayer.play().catch(error => {

        console.log("El navegador bloqueó la reproducción automática.");

    });

}



/*=========================================
PAUSAR
=========================================*/

function pauseMusic() {

    if (!musicPlayer) return;

    musicPlayer.pause();

}



/*=========================================
DETENER
=========================================*/

function stopMusic() {

    if (!musicPlayer) return;

    musicPlayer.pause();

    musicPlayer.currentTime = 0;

}



/*=========================================
CAMBIAR VOLUMEN
=========================================*/

function setVolume(value) {

    if (!musicPlayer) return;

    musicPlayer.volume = value;

}



/*=========================================
ALTERNAR PLAY / PAUSA
=========================================*/

function toggleMusic() {

    if (!musicPlayer) return;

    if (musicPlayer.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

}