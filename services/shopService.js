import { paginate, getTotalPages } from "../utils/paginate.js";
import { sortProducts } from "../utils/sortProducts.js";

function matchesSearch(product, search) {
    const text = [product.name, product.category, ...(product.tags ?? [])]
        .join(" ")
        .toLowerCase();

    return search
        .toLowerCase()
        .split(/\s+/)
        .every((word) => text.includes(word));
}

function filterProducts(products, { category, search }) {
    return products.filter(
        (product) =>
            (category === "all" || product.room === category) &&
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
