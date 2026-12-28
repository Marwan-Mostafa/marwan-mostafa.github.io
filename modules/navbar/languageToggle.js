import { isArabic, saveLanguage } from "../../state/languageState.js";

export function initLanguageToggle() {
    document.querySelectorAll("[data-language-toggle]").forEach((button) =>
        button.addEventListener("click", () => {
            if (saveLanguage(isArabic() ? "en" : "ar")) window.location.reload();
        })
    );
}
