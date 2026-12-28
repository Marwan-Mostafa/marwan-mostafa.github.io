import { products } from "../../data/products.js";

const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

export function formatOrderDate(order) {
    const date = new Date(order.createdAt);

    return Number.isNaN(date.getTime())
        ? "Unknown date"
        : date.toLocaleDateString("en-GB", { dateStyle: "medium" });
}

export function formatItemCount(order) {
    return plural(order.items.reduce((sum, { quantity }) => sum + quantity, 0), "item");
}

/** For example "Size XS · Purple". The order only keeps the colour's hex code. */
export function formatVariant({ id, size, color }) {
    const colorName = products
        .find((product) => product.id === id)
        ?.colors?.find(({ hex }) => hex === color)?.name;

    return [size && `Size ${size}`, colorName].filter(Boolean).join(" · ");
}
