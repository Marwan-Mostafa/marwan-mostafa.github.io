import { isDarkTheme, setDarkTheme } from "../../state/themeState.js";

export function initThemeToggle() {
    const buttons = document.querySelectorAll("[data-theme-toggle]");

    function sync() {
        buttons.forEach((button) => button.setAttribute("aria-pressed", String(isDarkTheme())));
    }

    buttons.forEach((button) =>
        button.addEventListener("click", () => {
            setDarkTheme(!isDarkTheme());
            sync();
        })
    );

    sync();
}
