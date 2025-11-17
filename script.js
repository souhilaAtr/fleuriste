// Menu mobile
const navToggle = document.getElementById("navToggle");
const nav = document.querySelector("header nav");

if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// Année dans le footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Modal bouquets
const bouquetButtons = document.querySelectorAll(".btn-link[data-bouquet]");
const bouquetModal = document.getElementById("bouquetModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

const bouquetDescriptions = {
    "Éclat de Printemps":
        "Un bouquet lumineux composé de tulipes, pivoines, renoncules et eucalyptus. Disponible en trois tailles (S, M, L). Idéal pour un anniversaire ou pour égayer un intérieur.",
    "Élégance Blanche":
        "Composition chic de roses blanches, lys, lisianthus et feuillages aériens. Parfait pour les mariages, les cérémonies et les intérieurs minimalistes.",
    "Coucher de Soleil":
        "Bouquet chaleureux aux tons orangés et rouges, avec gerberas, roses, alstroémères et feuillages dorés. Parfait pour dire merci ou féliciter.",
};

function openModal(name) {
    if (!bouquetModal) return;
    bouquetModal.classList.add("show");
    bouquetModal.setAttribute("aria-hidden", "false");
    if (modalTitle) modalTitle.textContent = name;
    if (modalText) {
        modalText.textContent =
            bouquetDescriptions[name] ||
            "Bouquet personnalisé, contactez-nous pour plus de détails.";
    }
}

function closeModal() {
    if (!bouquetModal) return;
    bouquetModal.classList.remove("show");
    bouquetModal.setAttribute("aria-hidden", "true");
}

bouquetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-bouquet");
        if (name) openModal(name);
    });
});

[modalClose, modalBackdrop].forEach((el) => {
    if (el) {
        el.addEventListener("click", closeModal);
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

// Formulaire de contact (simulation)
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        contactForm.reset();
        formSuccess.hidden = false;

        setTimeout(() => {
            formSuccess.hidden = true;
        }, 3500);
    });
}
