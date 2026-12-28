// Must match the `lg:` classes in components/Navbar.js.
const DESKTOP_QUERY = "(min-width: 1024px)";

export function initMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const panel = document.getElementById("mobile-menu-panel");

    if (!toggle || !panel) return;

    const icon = toggle.querySelector("i");
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    function setOpen(open) {
        // The `inert:` classes in Navbar.js hide the panel while it is closed.
        panel.toggleAttribute("inert", !open);

        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

        icon?.classList.toggle("fa-bars", !open);
        icon?.classList.toggle("fa-xmark", open);

        document.body.classList.toggle("overflow-hidden", open);
    }

    toggle.addEventListener("click", () => {
        const open = !isOpen();

        setOpen(open);

        if (open) panel.querySelector("a")?.focus();
    });

    panel.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    window.matchMedia(DESKTOP_QUERY).addEventListener("change", (event) => {
        if (event.matches && isOpen()) setOpen(false);
    });
}
