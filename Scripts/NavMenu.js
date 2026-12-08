// Phone menu: the hamburger button opens the nav links, and each project category
// opens its list in place when tapped. On wider screens the categories open on hover
// (css/base.css), so this script does nothing there.
(function () {
    const nav = document.querySelector(".site-nav");
    const toggle = nav && nav.querySelector(".nav-menu-toggle");
    if (!toggle) return;

    const phone = window.matchMedia("(max-width: 640px)");
    const dropdowns = Array.from(nav.querySelectorAll(".nav-dropdown"));

    function setOpen(open) {
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
        if (!open) dropdowns.forEach((d) => setCategory(d, false));
    }

    function setCategory(dropdown, open) {
        dropdown.classList.toggle("is-open", open);
        dropdown.querySelector(".nav-dropdown-trigger").setAttribute("aria-expanded", String(open));
    }

    function syncMode() {
        dropdowns.forEach((d) => {
            const trigger = d.querySelector(".nav-dropdown-trigger");
            if (phone.matches) trigger.setAttribute("aria-expanded", String(d.classList.contains("is-open")));
            else trigger.removeAttribute("aria-expanded");
        });
        if (!phone.matches) setOpen(false);
    }

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

    dropdowns.forEach((dropdown) => {
        dropdown.querySelector(".nav-dropdown-trigger").addEventListener("click", (event) => {
            if (!phone.matches) return;
            event.preventDefault();
            const open = !dropdown.classList.contains("is-open");
            dropdowns.forEach((d) => setCategory(d, d === dropdown && open));
        });
    });

    // Close after following a link (most go to another page or a section of this one).
    nav.querySelectorAll(".site-nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            if (phone.matches && !link.classList.contains("nav-dropdown-trigger")) setOpen(false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
            setOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (nav.classList.contains("is-open") && !nav.contains(event.target)) setOpen(false);
    });

    phone.addEventListener("change", syncMode);
    syncMode();
})();
