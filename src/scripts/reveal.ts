const revealElements =
    document.querySelectorAll<HTMLElement>("[data-reveal]");

const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const element = entry.target;

                if (
                    !reducedMotion.matches &&
                    !element.matches(":focus-within")
                ) {
                    const clearAnimation = (): void => {
                        element.classList.remove("reveal-in");
                    };

                    element.addEventListener(
                        "animationend",
                        clearAnimation,
                        { once: true }
                    );

                    element.addEventListener(
                        "animationcancel",
                        clearAnimation,
                        { once: true }
                    );

                    element.classList.add("reveal-in");
                }

                observer.unobserve(element);
            });
        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px 40px 0px"
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}