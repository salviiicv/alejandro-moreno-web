const navToggle = document.querySelector<HTMLButtonElement>("#nav-toggle");
const navLinks = document.querySelector<HTMLElement>("#nav-links");

if (navToggle && navLinks) {
    const setMenuOpen = (isOpen: boolean): void => {
        navLinks.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú",
        );
    };

    navToggle.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";

        setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuOpen(false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            navToggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenuOpen(false);
            navToggle.focus();
        }
    });

    const mobileViewport = window.matchMedia("(max-width: 1024px)");

    mobileViewport.addEventListener("change", (event) => {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });
}