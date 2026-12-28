import { categories } from "../data/categories.js";
import { priceRanges } from "../data/shopFilters.js";
import { paginate, getTotalPages } from "../utils/paginate.js";
import { sortProducts } from "../utils/sortProducts.js";
import { translate } from "../utils/translate.js";

/** Makes different spellings of the same Arabic word equal, such as أ and ا. */
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/[\u064b-\u0652\u0640]/g, "")
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي");
}

const getRoomLabel = (room) => categories.find(({ id }) => id === room)?.label ?? "";

/** English words always work. In Arabic the translated words work too. */
export function matchesSearch(product, search) {
    const tags = (product.tags ?? []).join(", ");
    const text = normalize(
        [
            product.name,
            product.category,
            product.room,
            tags,
            translate(product.category),
            translate(getRoomLabel(product.room)),
            translate(tags),
        ].join(" ")
    );

    return normalize(search)
        .trim()
        .split(/\s+/)
        .every((word) => text.includes(word));
}

function matchesPrice({ price }, rangeId) {
    const range = priceRanges.find(({ id }) => id === rangeId);

    return !range || (price >= range.min && price <= range.max);
}

/** Any of the chosen colours is enough. */
function matchesColors(product, names) {
    return !names.length || product.colors.some(({ name }) => names.includes(name));
}

function filterProducts(products, { category, search, price, colors, rating, onSale }) {
    return products.filter(
        (product) =>
            (category === "all" || product.room === category) &&
            product.rating >= rating &&
            (!onSale || Boolean(product.discount)) &&
            matchesPrice(product, price) &&
            matchesColors(product, colors) &&
            matchesSearch(product, search)
    );
}

export function getShopData(products, state) {
    const matching = sortProducts(filterProducts(products, state), state.sortBy);
    const totalPages = getTotalPages(matching, state.perPage);
    const currentPage = Math.min(state.currentPage, Math.max(1, totalPages));

    return {
        visibleProducts: paginate(matching, currentPage, state.perPage),
        totalProducts: matching.length,
        totalPages,
        currentPage,
    };
}

/**
 * Products for the quick search. The catalogue repeats its designs, so each
 * name is listed once. Names that start with the search come first.
 */
export function getSuggestions(products, search, limit = 6) {
    const text = search.trim().toLowerCase();

    if (!text) return [];

    const unique = new Map();

    products
        .filter((product) => matchesSearch(product, text))
        .forEach((product) => {
            if (!unique.has(product.name)) unique.set(product.name, product);
        });

    const startsWithText = ({ name }) => name.toLowerCase().startsWith(text);

    return [...unique.values()]
        .sort((a, b) => startsWithText(b) - startsWithText(a))
        .slice(0, limit);
}
