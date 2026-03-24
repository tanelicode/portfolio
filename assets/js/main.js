/*
    ========================================================
    HAUPTSKRIPT DER PORTFOLIO-SEITE
    Hier werden kleine Interaktionen der Website gesteuert:
    - Scroll-to-top-Button ein- und ausblenden
    - Sanft nach oben scrollen
    - Header beim Scrollen optisch leicht verändern
    - Besucherzähler laden
    ========================================================
*/

// Wichtige Elemente aus dem HTML holen
const header = document.querySelector(".site-header");
const scrollToTopButton = document.getElementById("scrollToTopBtn");
const navigationLinks = document.querySelectorAll('.nav-list a[href^="#"]');
const visitorCountElement = document.getElementById("visitor-count");

// Ab welcher Scrollhöhe bestimmte Effekte aktiv werden
const headerScrollOffset = 40;
const scrollButtonOffset = 300;

/*
    Diese Funktion reagiert auf das Scrollen der Seite.
    Dabei werden optische Zustände für Header und Top-Button gesetzt.
*/
function handleScroll() {
    const currentScrollY = window.scrollY;

    if (header) {
        if (currentScrollY > headerScrollOffset) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    }

    if (scrollToTopButton) {
        if (currentScrollY > scrollButtonOffset) {
            scrollToTopButton.style.opacity = "1";
            scrollToTopButton.style.visibility = "visible";
            scrollToTopButton.style.transform = "translateY(0)";
        } else {
            scrollToTopButton.style.opacity = "0";
            scrollToTopButton.style.visibility = "hidden";
            scrollToTopButton.style.transform = "translateY(10px)";
        }
    }
}

/*
    Klick auf den Nach-oben-Button
*/
if (scrollToTopButton) {
    scrollToTopButton.addEventListener("click", function (event) {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/*
    Klick auf Navigationslinks
*/
navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (!targetElement) {
            return;
        }

        event.preventDefault();

        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = targetPosition - headerHeight - 12;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    });
});

/*
    Besucherzähler laden
    Dieser Dienst zählt jeden Aufruf hoch.
*/
function loadVisitorCount() {
    if (!visitorCountElement) {
        return;
    }

    fetch("https://api.countapi.xyz/hit/tanelicode/portfolio-homepage")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (typeof data.value !== "undefined") {
                visitorCountElement.textContent = data.value;
            } else {
                visitorCountElement.textContent = "—";
            }
        })
        .catch(function () {
            visitorCountElement.textContent = "—";
        });
}

// Direkt beim Laden ausführen
handleScroll();
loadVisitorCount();

// Events
window.addEventListener("scroll", handleScroll);
window.addEventListener("resize", handleScroll);