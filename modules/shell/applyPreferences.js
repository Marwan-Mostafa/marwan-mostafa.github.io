// A classic script in the <head>, so the page is never drawn in the wrong theme first.
(() => {
    try {
        if (localStorage.getItem("furniro_theme") === "dark") {
            document.documentElement.dataset.theme = "dark";
        }
    } catch {
        // Storage is blocked: the light theme stays.
    }
})();
