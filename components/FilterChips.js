import { categories } from "../data/categories.js";
import { priceRanges } from "../data/shopFilters.js";
import { escapeHtml } from "../utils/escapeHtml.js";

const labelOf = (options, id) => options.find((option) => option.id === id)?.label;

/** One entry per active filter, with the change that turns it off. */
export function getActiveFilters(state) {
    return [
        state.search && { label: `“${state.search}”`, off: { search: "" } },
        state.category !== "all" && { label: labelOf(categories, state.category), off: { category: "all" } },
        state.price !== "all" && { label: labelOf(priceRanges, state.price), off: { price: "all" } },
        ...state.colors.map((name) => ({
            label: name,
            off: { colors: state.colors.filter((color) => color !== name) },
        })),
        state.rating && { label: `${state.rating} stars and up`, off: { rating: 0 } },
        state.onSale && { label: "On sale", off: { onSale: false } },
    ].filter(Boolean);
}

export function renderFilterChips(state) {
    return getActiveFilters(state)
        .map(({ label }, index) => `
            <li>
                <button type="button" data-chip="${index}" aria-label="Remove filter: ${escapeHtml(label)}"
                    class="flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-brand-dark
                           bg-surface px-4 text-sm font-medium text-brand-dark transition-colors hover:bg-sand-strong">
                    ${escapeHtml(label)}
                    <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                </button>
            </li>
        `)
        .join("");
}
