import { categories } from "../data/categories.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { formatPrice } from "../utils/formatPrice.js";

const HEADING = "px-3 pb-2 text-sm font-medium text-muted";
const PILL = `inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4
    text-[15px] text-ink transition-colors hover:border-brand-dark hover:bg-sand-strong`;

export const getSearchUrl = (search) => `/pages/shop/shop.html?q=${encodeURIComponent(search)}`;

export function renderSearchDialog() {
    return `
        <dialog id="search-dialog" aria-label="Search products"
            class="mx-auto mt-0 h-dvh max-h-none w-full max-w-none bg-surface p-0 text-ink shadow-2xl
                   backdrop:bg-black/40 sm:mt-[10vh] sm:h-fit sm:max-h-[80vh] sm:max-w-[640px] sm:rounded-[20px]">
            <form id="search-form" role="search" class="sticky top-0 flex items-center gap-3 border-b-2 border-line bg-surface px-5 focus-within:border-brand-dark">
                <i class="fa-solid fa-magnifying-glass text-muted" aria-hidden="true"></i>
                <input id="search-input" type="search" autocomplete="off" enterkeyhint="search"
                    placeholder="Search for a product or room" aria-label="Search products"
                    role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list"
                    class="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none!">
                <button type="button" data-close-search aria-label="Close search"
                    class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full
                           text-muted transition-colors hover:bg-subtle">
                    <i class="fa-solid fa-xmark text-lg" aria-hidden="true"></i>
                </button>
            </form>

            <p id="search-status" role="status" class="sr-only"></p>
            <div id="search-body" class="px-2 py-4"></div>
        </dialog>
    `;
}

/** Shown before anything is typed. */
export function renderSearchStart(recentSearches) {
    return `
        ${recentSearches.length ? `
            <div class="flex items-center justify-between pr-3">
                <h2 class="${HEADING}">Recent searches</h2>
                <button type="button" data-clear-searches class="min-h-8 cursor-pointer pb-2 text-sm underline">Clear</button>
            </div>
            <ul class="mb-6 flex flex-wrap gap-2 px-3">
                ${recentSearches.map((search) => `
                    <li>
                        <button type="button" data-search="${escapeHtml(search)}" class="${PILL}">
                            <i class="fa-solid fa-clock-rotate-left text-sm text-muted" aria-hidden="true"></i>
                            ${escapeHtml(search)}
                        </button>
                    </li>
                `).join("")}
            </ul>
        ` : ""}

        <h2 class="${HEADING}">Shop by room</h2>
        <ul class="flex flex-wrap gap-2 px-3">
            ${categories.map(({ id, label }) => `
                <li><a href="/pages/shop/shop.html?category=${id}" class="${PILL}">${label}</a></li>
            `).join("")}
            <li><a href="/pages/shop/shop.html?sale=1" class="${PILL}">On sale</a></li>
        </ul>
    `;
}

const OPTION = `flex cursor-pointer items-center gap-4 rounded-xl px-3 py-2 hover:bg-cream
    aria-selected:bg-sand-strong`;

function renderSuggestion(product, index) {
    return `
        <a id="search-option-${index}" role="option" aria-selected="false" tabindex="-1" class="${OPTION}"
            href="/pages/singleProduct/singleProduct.html?id=${encodeURIComponent(product.id)}">
            <img src="${escapeHtml(product.image)}" alt="" class="size-14 shrink-0 rounded-lg object-cover">
            <span class="min-w-0 flex-1">
                <span class="block truncate font-medium">${escapeHtml(product.name)}</span>
                <span class="block truncate text-sm text-muted">${escapeHtml(product.category)}</span>
            </span>
            <span class="whitespace-nowrap text-[15px] font-semibold">${formatPrice(product.price)}</span>
        </a>
    `;
}

export function renderSearchResults(products, search, total) {
    if (!products.length) {
        return `
            <div class="px-3 py-10 text-center">
                <p class="text-lg font-semibold">No products match “${escapeHtml(search)}”</p>
                <p class="mt-2 text-muted">Try a shorter word, or a room such as living.</p>
            </div>
        `;
    }

    return `
        <div id="search-results" role="listbox" aria-label="Products">
            ${products.map(renderSuggestion).join("")}
            <a id="search-option-${products.length}" role="option" aria-selected="false" tabindex="-1"
                href="${escapeHtml(getSearchUrl(search))}" data-all-results
                class="${OPTION} mt-2 justify-center py-4 font-medium text-brand-dark underline underline-offset-4">
                View all ${total} results
            </a>
        </div>
    `;
}
