import { categories } from "../data/categories.js";
import { colors, priceRanges, ratings } from "../data/shopFilters.js";

const PAGE_SIZES = [16, 32];
const SORTS = ["default", "price", "price-desc", "rating", "name", "newest"];

/** What "Clear filters" goes back to. */
export const NO_FILTERS = Object.freeze({
    search: "",
    category: "all",
    price: "all",
    colors: Object.freeze([]),
    rating: 0,
    onSale: false,
});

const DEFAULTS = Object.freeze({
    currentPage: 1,
    perPage: PAGE_SIZES[0],
    sortBy: "default",
    viewMode: "grid",
    ...NO_FILTERS,
});

export const state = { ...DEFAULTS };

const pickId = (options, id) => (options.some((option) => option.id === id) ? id : "all");

/** The URL is the source of truth, so Back, refresh and shared links all work. */
export function readStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const page = Number(params.get("page"));
    const show = params.get("show");
    const colorNames = (params.get("color") ?? "").split(",");

    Object.assign(state, DEFAULTS, {
        currentPage: Number.isInteger(page) && page > 0 ? page : 1,
        perPage: show === "all"
            ? Infinity
            : PAGE_SIZES.find((size) => String(size) === show) ?? DEFAULTS.perPage,
        sortBy: SORTS.includes(params.get("sort")) ? params.get("sort") : DEFAULTS.sortBy,
        viewMode: params.get("view") === "list" ? "list" : "grid",
        search: (params.get("q") ?? "").trim(),
        category: pickId(categories, params.get("category")),
        price: pickId(priceRanges, params.get("price")),
        colors: colors.map(({ name }) => name).filter((name) => colorNames.includes(name)),
        rating: ratings.find((value) => String(value) === params.get("rating")) ?? 0,
        onSale: params.get("sale") === "1",
    });
}

/** `newEntry` adds a step to the browser history instead of replacing the current one. */
export function writeStateToUrl({ newEntry = false } = {}) {
    const params = new URLSearchParams();

    if (state.category !== DEFAULTS.category) params.set("category", state.category);
    if (state.search) params.set("q", state.search);
    if (state.price !== DEFAULTS.price) params.set("price", state.price);
    if (state.colors.length) params.set("color", state.colors.join(","));
    if (state.rating) params.set("rating", state.rating);
    if (state.onSale) params.set("sale", "1");
    if (state.sortBy !== DEFAULTS.sortBy) params.set("sort", state.sortBy);
    if (state.perPage !== DEFAULTS.perPage) {
        params.set("show", state.perPage === Infinity ? "all" : state.perPage);
    }
    if (state.viewMode !== DEFAULTS.viewMode) params.set("view", state.viewMode);
    if (state.currentPage > 1) params.set("page", state.currentPage);

    const query = params.toString();
    const url = window.location.pathname + (query ? `?${query}` : "");

    window.history[newEntry ? "pushState" : "replaceState"](null, "", url);
}
