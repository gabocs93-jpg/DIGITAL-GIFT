/*
==========================================
DIGITAL GIFT PRO
counter.js
Versión 1.0
==========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    initializeCounter();

});


/*=========================================
INICIALIZAR CONTADOR
=========================================*/

function initializeCounter() {

    // Si el contador está desactivado
    if (!gift.effects.showCounter) {

        const section = document.getElementById("counter");

        if (section) {

            section.style.display = "none";

        }

        return;

    }

    updateCounter();

    // Actualizar cada segundo
    setInterval(updateCounter, 1000);

}


/*=========================================
ACTUALIZAR CONTADOR
=========================================*/

function updateCounter() {

    const container = document.getElementById("countdown");

    if (!container) return;

    const startDate = new Date(gift.relationshipDate);

    const now = new Date();

    let difference = now - startDate;

    if (difference < 0) {

        container.innerHTML = "<h3>La historia aún no comienza ❤️</h3>";

        return;

    }

    const seconds = Math.floor(difference / 1000);

    const days = Math.floor(seconds / 86400);

    const hours = Math.floor((seconds % 86400) / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    container.innerHTML = `

        <div class="counter-card">
            <span>${days}</span>
            <small>Días</small>
        </div>

        <div class="counter-card">
            <span>${hours}</span>
            <small>Horas</small>
        </div>

        <div class="counter-card">
            <span>${minutes}</span>
            <small>Minutos</small>
        </div>

        <div class="counter-card">
            <span>${secs}</span>
            <small>Segundos</small>
        </div>

    `;

}