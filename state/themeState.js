// modules/shell/applyPreferences.js reads the same key before the page is drawn.
const KEY = "furniro_theme";

export function isDarkTheme() {
    return document.documentElement.dataset.theme === "dark";
}

/** The theme still changes for this page when the browser blocks storage. */
export function setDarkTheme(dark) {
    const theme = dark ? "dark" : "light";

    document.documentElement.dataset.theme = theme;

    try {
        localStorage.setItem(KEY, theme);
    } catch (error) {
        console.warn("[themeState] Could not save the theme.", error);
    }
}
