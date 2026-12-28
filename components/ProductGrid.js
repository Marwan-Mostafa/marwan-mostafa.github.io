import { escapeHtml } from "../utils/escapeHtml.js";
import { renderProductCard } from "./ProductCard.js";


export function renderProductGrid({
    products = [],
    viewMode = "grid",
    emptyMessage = "No products found.",
} = {}) {
    const safeProducts = Array.isArray(products) ? products : [];

    if (!safeProducts.length) {
        return `
            <div class="py-20 text-center">
                <h2 class="text-2xl font-bold">
                    ${escapeHtml(emptyMessage)}
                </h2>
            </div>
        `;
    }

    const layoutClasses = viewMode === "list"
        ? "product-list flex flex-col gap-6"
        : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full max-w-[1286px] mx-auto";

    return `
        <div class="${layoutClasses}">
            ${safeProducts.map(product => renderProductCard(product)).join("")}
        </div>
    `;
}