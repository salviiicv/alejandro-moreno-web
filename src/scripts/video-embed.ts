document.querySelectorAll<HTMLElement>("[data-video-embed]").forEach((container) => {
    const button = container.querySelector<HTMLButtonElement>(".video-trigger");
    const { videoId, videoTitle } = container.dataset;

    if (!button || !videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
        return;
    }

    button.addEventListener("click", () => {
        const iframe = document.createElement("iframe");

        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
        iframe.title = videoTitle ?? "Testimonio de cliente";
        iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        container.replaceChildren(iframe);
        iframe.focus();
    }, { once: true });
});