import { categories } from "../data/categories.js";
import { colors, priceRanges, ratings } from "../data/shopFilters.js";

const LABEL = "mb-2 block text-sm font-medium";
const FIELD = "h-11 w-full rounded-md border border-line-strong bg-surface px-3";

function renderSelect({ id, label, allLabel, allValue = "all", options }) {
    return `
        <div>
            <label for="${id}" class="${LABEL}">${label}</label>
            <select id="${id}" class="${FIELD}">
                <option value="${allValue}">${allLabel}</option>
                ${options.map(({ value, text }) => `<option value="${value}">${text}</option>`).join("")}
            </select>
        </div>
    `;
}

function renderColor({ name, hex }) {
    return `
        <label class="flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface
                      pl-2 pr-4 text-sm transition-colors has-checked:border-brand-dark has-checked:bg-sand-strong
                      has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark">
            <input type="checkbox" name="color" value="${name}" class="sr-only">
            <span class="size-5 rounded-full border border-line-strong" style="background-color:${hex}" aria-hidden="true"></span>
            ${name}
        </label>
    `;
}

export function renderFilterPanel() {
    return `
        <div class="mx-auto grid max-w-[1440px] gap-x-4 gap-y-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div>
                <label for="shopSearch" class="${LABEL}">Search products</label>
                <input id="shopSearch" type="search" autocomplete="off" placeholder="Sofa, lamp, Syltherine…" class="${FIELD}">
            </div>

            ${renderSelect({
                id: "categoryFilter",
                label: "Room",
                allLabel: "All rooms",
                options: categories.map(({ id, label }) => ({ value: id, text: label })),
            })}

            ${renderSelect({
                id: "priceFilter",
                label: "Price",
                allLabel: "Any price",
                options: priceRanges.map(({ id, label }) => ({ value: id, text: label })),
            })}

            ${renderSelect({
                id: "ratingFilter",
                label: "Rating",
                allLabel: "Any rating",
                allValue: 0,
                options: ratings.map((rating) => ({ value: rating, text: `${rating} stars and up` })),
            })}

            <fieldset class="sm:col-span-2 lg:col-span-3">
                <legend class="${LABEL}">Colour</legend>
                <div class="flex flex-wrap gap-2">${colors.map(renderColor).join("")}</div>
            </fieldset>

            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 sm:col-span-2 lg:col-span-1 lg:self-end lg:justify-end">
                <label class="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
                    <input id="saleFilter" type="checkbox" class="size-5 cursor-pointer accent-brand-dark">
                    On sale only
                </label>
                <button id="clearFilters" type="button" class="min-h-11 cursor-pointer font-medium underline">
                    Clear filters
                </button>
            </div>
        </div>
    `;
}
