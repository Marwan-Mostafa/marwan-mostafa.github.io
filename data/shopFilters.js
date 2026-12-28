import { products } from "./products.js";

/** Both ends are included, so a price on the edge is never lost between two ranges. */
export const priceRanges = [
    { id: "under-1m", label: "Under Rp 1.000.000", min: 0, max: 999_999 },
    { id: "1m-5m", label: "Rp 1.000.000 to 5.000.000", min: 1_000_000, max: 5_000_000 },
    { id: "over-5m", label: "Over Rp 5.000.000", min: 5_000_001, max: Infinity },
];

export const ratings = [4.5, 4.7];

/** Every colour in the catalogue, once. */
export const colors = [
    ...new Map(products.flatMap((product) => product.colors).map((color) => [color.name, color])).values(),
];
