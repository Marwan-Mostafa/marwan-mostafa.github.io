// modules/shell/applyPreferences.js reads the same key before the page is drawn.
const KEY = "furniro_language";

export function isArabic() {
    return globalThis.document?.documentElement.lang === "ar";
}

/** Returns false when the browser blocks storage, because the choice would be lost on reload. */
export function saveLanguage(language) {
    try {
        localStorage.setItem(KEY, language);
        return true;
    } catch (error) {
        console.warn("[languageState] Could not save the language.", error);
        return false;
    }
}
