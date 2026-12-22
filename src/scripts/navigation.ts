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

    navToggle.closest("nav")?.classList.add("nav-ready");
}

const mainNav = document.querySelector<HTMLElement>("#main-nav");

if (mainNav) {
    const updateNavigation = (): void => {
        mainNav.classList.toggle(
            "scrolled",
            window.scrollY > 20
        );
    };

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();
}

const sectionLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("#nav-links .nav-link")
).flatMap((link) => {
    const href = link.getAttribute("href");

    if (!href?.startsWith("#")) {
        return [];
    }

    const section = document.getElementById(href.slice(1));

    return section ? [{ link, section }] : [];
});

const updateActiveSection = (): void => {
    const activationLine =
        (mainNav?.getBoundingClientRect().bottom ?? 0) + 32;

    const current = sectionLinks.find(({ section }) => {
        const { top, bottom } = section.getBoundingClientRect();

        return top <= activationLine && bottom > activationLine;
    });

    sectionLinks.forEach(({ link }) => {
        const isActive = link === current?.link;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

let updatePending = false;

const scheduleActiveSectionUpdate = (): void => {
    if (updatePending) {
        return;
    }

    updatePending = true;

    requestAnimationFrame(() => {
        updatePending = false;
        updateActiveSection();
    });
};

window.addEventListener("scroll", scheduleActiveSectionUpdate, {
    passive: true
});

window.addEventListener("resize", scheduleActiveSectionUpdate);

updateActiveSection();