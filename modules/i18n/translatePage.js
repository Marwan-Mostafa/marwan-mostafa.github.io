import { isArabic } from "../../state/languageState.js";
import { translate } from "../../utils/translate.js";

const ATTRIBUTES = ["aria-label", "aria-roledescription", "placeholder", "title", "alt"];
// What visitors typed themselves, such as their name, is never translated.
const SKIP = 'script, style, textarea, [translate="no"]';

function translateText(node) {
    const { data } = node;

    if (!/[a-z]/i.test(data) || node.parentElement?.closest(SKIP)) return;

    const translated = translate(data);

    if (translated === data) return;

    // The spaces around the text separate it from the elements next to it.
    node.data = data.match(/^\s*/)[0] + translated + data.match(/\s*$/)[0];
}

function translateAttribute(element, name) {
    const value = element.getAttribute(name);

    if (!value || element.closest(SKIP)?.matches("[translate]")) return;

    const translated = translate(value);

    if (translated !== value) element.setAttribute(name, translated);
}

function translateTree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
        translateText(root);
        return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) translateText(walker.currentNode);

    [root, ...root.querySelectorAll(ATTRIBUTES.map((name) => `[${name}]`).join())].forEach((element) =>
        ATTRIBUTES.forEach((name) => translateAttribute(element, name))
    );
}

/**
 * The components are written in English. In Arabic this translates the page and
 * everything added to it later, before the browser draws the change.
 */
export function initTranslation() {
    if (!isArabic()) return;

    const page = document.documentElement;

    translateTree(page);
    delete page.dataset.translating;

    new MutationObserver((changes) =>
        changes.forEach(({ type, target, attributeName, addedNodes }) => {
            if (type === "childList") addedNodes.forEach(translateTree);
            else if (type === "characterData") translateText(target);
            else translateAttribute(target, attributeName);
        })
    ).observe(page, {
        childList: true,
        characterData: true,
        subtree: true,
        attributeFilter: ATTRIBUTES,
    });
}
