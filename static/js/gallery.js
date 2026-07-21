/*
==========================================
DIGITAL GIFT PRO
gallery.js
Versión 1.0
==========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadGallery();

});


/*=========================================
CARGAR GALERÍA
=========================================*/

function loadGallery() {

    const gallery = document.getElementById("galleryGrid");

    if (!gallery) return;

    gallery.innerHTML = "";

    gift.gallery.forEach((image, index) => {

        const card = document.createElement("div");

        card.className = "gallery-card fade-up";

        const img = document.createElement("img");

        img.src = image;

        img.alt = `Recuerdo ${index + 1}`;

        img.loading = "lazy";

        img.className = "gallery-image";

        img.addEventListener("click", () => {

            openLightbox(image);

        });

        card.appendChild(img);

        gallery.appendChild(card);

    });

}


/*=========================================
LIGHTBOX
=========================================*/

function openLightbox(image) {

    let lightbox = document.getElementById("lightbox");

    if (!lightbox) {

        lightbox = document.createElement("div");

        lightbox.id = "lightbox";

        lightbox.innerHTML = `
            <span id="closeLightbox">&times;</span>
            <img id="lightboxImage">
        `;

        document.body.appendChild(lightbox);

        document
            .getElementById("closeLightbox")
            .addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", (e) => {

            if (e.target.id === "lightbox") {

                closeLightbox();

            }

        });

    }

    document.getElementById("lightboxImage").src = image;

    lightbox.classList.add("show");

}


/*=========================================
CERRAR LIGHTBOX
=========================================*/

function closeLightbox() {

    const lightbox = document.getElementById("lightbox");

    if (lightbox) {

        lightbox.classList.remove("show");

    }

}