import { products } from "../../data/products.js";
import { addToCart } from "../../state/cartState.js";
import { getStockLeft } from "../cart/stock.js";

/**
 * Puts the items of a past order back in the cart at today's price, in the
 * same size and colour, and never more than the stock left.
 * Returns how many units were ordered and how many were added.
 */
export function reorder(order) {
    let wanted = 0;
    let added = 0;

    order.items.forEach((item) => {
        wanted += item.quantity;

        const product = products.find(({ id }) => id === item.id);
        const quantity = product ? Math.min(item.quantity, getStockLeft(item.id)) : 0;

        if (quantity < 1) return;

        addToCart({ ...product, size: item.size, color: item.color, quantity });
        added += quantity;
    });

    return { wanted, added };
}
