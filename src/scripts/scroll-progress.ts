const progressBar = document.querySelector<HTMLElement>("#scroll-progress");

if (progressBar) {
    const updateProgress = (): void => {
        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? window.scrollY / documentHeight
            : 0;

        const normalizedProgress = Math.min(
            Math.max(progress, 0), 1
        );

        progressBar.style.transform =
            `scaleX(${normalizedProgress})`;
    };

    let updatePending = false;

    const scheduleUpdate = (): void => {
        if (updatePending) {
            return;
        }

        updatePending = true;

        requestAnimationFrame(() => {
            updatePending = false;
            updateProgress();
        });
    };

    window.addEventListener("scroll", scheduleUpdate, {
        passive: true
    });

    window.addEventListener("resize", scheduleUpdate);

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);

    updateProgress();
}