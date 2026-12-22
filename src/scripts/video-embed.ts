document.querySelectorAll<HTMLElement>("[data-video-embed]").forEach((container) => {
    const link = container.querySelector<HTMLAnchorElement>(".video-trigger");
    const { videoId, videoTitle } = container.dataset;

    if (!link || !videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
        return;
    }

    link.addEventListener("click", (event) => {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        const iframe = document.createElement("iframe");

        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
        iframe.title = videoTitle ?? "Testimonio de cliente";
        iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        container.replaceChildren(iframe);
        iframe.focus();
    });
});