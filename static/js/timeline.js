/*
==========================================
DIGITAL GIFT PRO
timeline.js
Versión 1.0
==========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadTimeline();

});


/*=========================================
CARGAR TIMELINE
=========================================*/

function loadTimeline() {

    const container = document.getElementById("timelineContainer");

    if (!container) return;

    container.innerHTML = "";

    // Si el timeline está desactivado
    if (!gift.effects.showTimeline) {

        document.getElementById("timeline").style.display = "none";

        return;

    }

    gift.timeline.forEach((item, index) => {

        const card = document.createElement("div");

        card.className = "timeline-card fade-up";

        card.innerHTML = `

            <div class="timeline-date">

                ${item.date}

            </div>

            <div class="timeline-content">

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>

        `;

        // Pequeño retraso para animación
        card.style.animationDelay = `${index * 0.2}s`;

        container.appendChild(card);

    });

}