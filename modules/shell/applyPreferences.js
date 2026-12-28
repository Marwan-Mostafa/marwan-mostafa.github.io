// A classic script in the <head>, so the page is never drawn in the wrong theme or language first.
(() => {
    const page = document.documentElement;

    try {
        if (localStorage.getItem("furniro_theme") === "dark") page.dataset.theme = "dark";

        if (localStorage.getItem("furniro_language") === "ar") {
            page.lang = "ar";
            page.dir = "rtl";

            // The page stays hidden until modules/i18n/translatePage.js is done, or for 3 seconds if it fails.
            page.dataset.translating = "";
            setTimeout(() => delete page.dataset.translating, 3000);
        }
    } catch {
        // Storage is blocked: the light theme and English stay.
    }
})();
