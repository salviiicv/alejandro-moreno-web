const parallaxContainer =
    document.querySelector<HTMLElement>("[data-parallax]");

const parallaxEnabled = window.matchMedia(
    "(min-width: 769px) and (prefers-reduced-motion: no-preference)"
);

if (parallaxContainer) {
    const updateParallax = (): void => {
        if (!parallaxEnabled.matches) {
            parallaxContainer.classList.remove("parallax-active");
            parallaxContainer.style.removeProperty("--parallax-y");
            return;
        }

        const rect = parallaxContainer.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        if (rect.bottom <= 0 || rect.top >= viewportHeight) {
            parallaxContainer.classList.remove("parallax-active");
            return;
        }

        const elementCenter = rect.top + rect.height / 2;
        const viewportCenter = viewportHeight / 2;

        const distance = elementCenter - viewportCenter;

        const normalized = distance /
            ((viewportHeight + rect.height) / 2);

        const limit = Math.min(28, rect.height * 0.06);

        const offset = Math.max(
            -limit,
            Math.min(limit, -normalized * limit)
        );

        parallaxContainer.style.setProperty(
            "--parallax-y",
            `${offset.toFixed(2)}px`
        );

        parallaxContainer.classList.add("parallax-active");
    };

    let updatePending = false;

    const scheduleUpdate = (): void => {
        if (updatePending) {
            return;
        }

        updatePending = true;

        requestAnimationFrame(() => {
            updatePending = false;
            updateParallax();
        });
    };

    window.addEventListener("scroll", scheduleUpdate, {
        passive: true
    });

    window.addEventListener("resize", scheduleUpdate);

    parallaxEnabled.addEventListener("change", scheduleUpdate);

    updateParallax();
}