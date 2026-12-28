import { isArabic } from "../state/languageState.js";

const PLACEHOLDER = /\{(\d)\}/g;
const escapeRegExp = (text) => text.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
const countLiterals = (text) => text.replace(PLACEHOLDER, "").length;

/** Turns a dictionary into a function. Text it does not know comes back unchanged. */
export function createTranslator(dictionary) {
    // "Add {0} to cart" also has to match "Add Lolito to cart". The most exact one is tried first.
    const patterns = Object.entries(dictionary)
        .filter(([english]) => english.includes("{0}"))
        .sort(([a], [b]) => countLiterals(b) - countLiterals(a))
        .map(([english, translated]) => ({
            regExp: new RegExp(`^${escapeRegExp(english).replace(PLACEHOLDER, "(.+?)")}$`, "s"),
            translated,
        }));

    return function translate(text) {
        const key = String(text ?? "").replace(/\s+/g, " ").trim();

        if (Object.hasOwn(dictionary, key)) return dictionary[key];

        for (const { regExp, translated } of patterns) {
            const parts = key.match(regExp)?.slice(1);

            // The parts can be known words too, such as the colour in "Size XS · Black".
            if (parts) return translated.replace(PLACEHOLDER, (_, index) => translate(parts[index]));
        }

        return text;
    };
}

// English visitors never download the Arabic text.
const dictionary = isArabic() ? (await import("../modules/i18n/arabic.js")).ARABIC : {};

export const translate = createTranslator(dictionary);
