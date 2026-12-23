document.querySelectorAll<HTMLElement>("[data-video-embed]").forEach((container) => {
    const link = container.querySelector<HTMLAnchorElement>(".video-trigger");
    const dialog = container.querySelector<HTMLDialogElement>("[data-video-consent]");
    const closeButton = container.nextElementSibling;
    const { videoId, videoTitle } = container.dataset;

    if (
        !link ||
        !dialog ||
        typeof dialog.showModal !== "function" ||
        !(closeButton instanceof HTMLButtonElement) ||
        !closeButton.matches("[data-video-close]") ||
        !videoId ||
        !/^[A-Za-z0-9_-]{11}$/.test(videoId)
    ) {
        return;
    }

    let activeIframe: HTMLIFrameElement | null = null;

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

        if (!dialog.open) {
            dialog.returnValue = "";
            dialog.showModal();
        }
    });

    dialog.addEventListener("close", () => {
        if (dialog.returnValue !== "accept") {
            link.focus();
            return;
        }

        if (activeIframe) {
            return;
        }

        const iframe = document.createElement("iframe");

        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
        iframe.title = videoTitle ?? "Testimonio de cliente";
        iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        activeIframe = iframe;

        link.replaceWith(iframe);
        closeButton.hidden = false;
        iframe.focus();
    });

    closeButton.addEventListener("click", () => {
        if (!activeIframe) {
            return;
        }

        activeIframe.replaceWith(link);
        activeIframe = null;

        closeButton.hidden = true;
        link.focus();
    });
});