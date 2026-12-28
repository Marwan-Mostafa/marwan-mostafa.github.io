import { initMobileMenu } from "../navbar/mobileMenu.js";
import { initTranslation } from "../i18n/translatePage.js";
import { initLanguageToggle } from "../navbar/languageToggle.js";
import { initThemeToggle } from "../navbar/themeToggle.js";
import { setupCartBadge } from "../navbar/cartBadge.js";
import { setupWishlistBadge } from "../navbar/wishlistBadge.js";
import { initNewsletterForm } from "../home/newsletterForm.js";
import { initSearch } from "../search/initSearch.js";

const FEATURES = {
    translation: initTranslation,
    languageToggle: initLanguageToggle,
    mobileMenu: initMobileMenu,
    themeToggle: initThemeToggle,
    cartBadge: setupCartBadge,
    wishlistBadge: setupWishlistBadge,
    newsletter: initNewsletterForm,
    search: initSearch,
};

/**
 * Starts everything the navbar and footer need. Every page calls this once,
 * after rendering them, so all pages behave the same.
 * One failing feature must not stop the others.
 */
export function initPageShell() {
    Object.entries(FEATURES).forEach(([name, start]) => {
        try {
            start();
        } catch (error) {
            console.error(`[pageShell] Failed to start: ${name}`, error);
        }
    });
}
