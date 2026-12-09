// Screenshot gallery (markup in _includes/components/gallery.njk).
// The slide track is a CSS scroll-snap strip, so swiping works natively; this script
// keeps the counter, thumbnails and full-screen viewer in step with it.
(function () {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.querySelectorAll("[data-gallery]").forEach(setUpGallery);

    function setUpGallery(root) {
        const track = root.querySelector(".gallery-track");
        const slides = Array.from(root.querySelectorAll(".gallery-slide"));
        const images = slides.map((slide) => slide.querySelector("img"));
        const thumbs = Array.from(root.querySelectorAll(".gallery-thumb"));
        const thumbStrip = root.querySelector(".gallery-thumbs");
        const caption = root.querySelector(".gallery-caption");
        const dialog = root.querySelector(".lightbox");
        const stage = dialog.querySelector(".lightbox-stage");
        const bigImage = dialog.querySelector(".lightbox-image");
        const bigCaption = dialog.querySelector(".lightbox-caption");
        const count = slides.length;
        let index = 0;
        let opener = null;

        function goTo(newIndex, instant) {
            index = (newIndex + count) % count;
            track.scrollTo({
                left: slides[index].offsetLeft,
                behavior: instant || dialog.open || reduceMotion.matches ? "auto" : "smooth"
            });
            update();
        }

        function update() {
            root.querySelectorAll("[data-current]").forEach((el) => { el.textContent = index + 1; });
            thumbs.forEach((thumb, i) => {
                if (i === index) thumb.setAttribute("aria-current", "true");
                else thumb.removeAttribute("aria-current");
            });
            const active = thumbs[index];
            if (active) {
                // Keep the active thumbnail in view without scrolling the page.
                const left = active.offsetLeft - thumbStrip.offsetLeft;
                if (left < thumbStrip.scrollLeft || left + active.offsetWidth > thumbStrip.scrollLeft + thumbStrip.clientWidth) {
                    thumbStrip.scrollTo({ left: left - (thumbStrip.clientWidth - active.offsetWidth) / 2 });
                }
            }
            const text = images[index].dataset.caption || "";
            if (caption) caption.textContent = text;
            root.querySelectorAll("[data-status]").forEach((el) => {
                el.textContent = `Screenshot ${index + 1} of ${count}`;
            });
            if (dialog.open) showBig();
        }

        function showBig() {
            const image = images[index];
            bigImage.src = image.dataset.full;
            bigImage.alt = image.alt;
            bigCaption.textContent = [image.dataset.date, image.dataset.caption].filter(Boolean).join(": ");
            bigCaption.hidden = !bigCaption.textContent;
            // Load the neighbours now, so moving to them doesn't flash.
            [index + 1, index - 1].forEach((i) => {
                new Image().src = images[(i + count) % count].dataset.full;
            });
        }

        function open() {
            opener = document.activeElement;
            dialog.showModal();
            showBig();
        }

        // When the reader swipes or scrolls the track, follow it once it settles.
        let settleTimer;
        track.addEventListener("scroll", () => {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                const nearest = Math.round(track.scrollLeft / track.clientWidth);
                if (nearest !== index && nearest >= 0 && nearest < count) {
                    index = nearest;
                    update();
                }
            }, 80);
        }, { passive: true });

        root.querySelector(".gallery-prev")?.addEventListener("click", () => goTo(index - 1));
        root.querySelector(".gallery-next")?.addEventListener("click", () => goTo(index + 1));
        dialog.querySelector(".lightbox-prev")?.addEventListener("click", () => goTo(index - 1));
        dialog.querySelector(".lightbox-next")?.addEventListener("click", () => goTo(index + 1));
        thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => goTo(i)));
        // Buttons elsewhere on the page (e.g. timeline dates) that show a slide here:
        // data-show-slide="<index>" and aria-controls naming this gallery or an element around it.
        document.querySelectorAll("[data-show-slide][aria-controls]").forEach((button) => {
            const target = document.getElementById(button.getAttribute("aria-controls"));
            if (!target || !target.contains(root)) return;
            button.addEventListener("click", () => {
                goTo(Number(button.dataset.showSlide));
                root.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
            });
        });
        root.querySelector(".gallery-expand").addEventListener("click", open);
        images.forEach((image) => image.addEventListener("click", open));

        dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
        // Tapping the dark area around the image closes; tapping the image itself does not,
        // so people can pinch to zoom.
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog || event.target === stage) dialog.close();
        });
        dialog.addEventListener("close", () => {
            bigImage.removeAttribute("src");
            if (opener && document.contains(opener)) opener.focus();
        });

        // Arrow keys only while focus is inside this gallery or its full-screen view.
        root.addEventListener("keydown", (event) => {
            if (count < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === "ArrowLeft") { event.preventDefault(); goTo(index - 1); }
            else if (event.key === "ArrowRight") { event.preventDefault(); goTo(index + 1); }
        });

        // Full-screen swipes: left/right to change image, down to close.
        // Ignored while pinch-zoomed or using more than one finger.
        let touchStart = null;
        stage.addEventListener("touchstart", (event) => {
            const zoomed = window.visualViewport && window.visualViewport.scale > 1.01;
            touchStart = event.touches.length === 1 && !zoomed
                ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
                : null;
        }, { passive: true });
        stage.addEventListener("touchend", (event) => {
            if (!touchStart || event.changedTouches.length !== 1) return;
            const dx = event.changedTouches[0].clientX - touchStart.x;
            const dy = event.changedTouches[0].clientY - touchStart.y;
            touchStart = null;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && count > 1) {
                goTo(index + (dx < 0 ? 1 : -1));
            } else if (dy > 90 && dy > Math.abs(dx) * 1.5) {
                dialog.close();
            }
        }, { passive: true });

        // Keep the same slide in place if the window is resized.
        window.addEventListener("resize", () => {
            track.scrollTo({ left: slides[index].offsetLeft, behavior: "auto" });
        });

        update();
    }
})();
