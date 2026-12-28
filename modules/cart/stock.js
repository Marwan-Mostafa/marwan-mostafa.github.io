import { products } from "../../data/products.js";
import { getCart } from "../../state/cartState.js";
import { isSameCartLine } from "../../state/cartHelpers.js";

/**
 * How many more units of a product fit in the cart. Stock is shared by all
 * sizes and colours. Pass `excluding` to leave one cart line out of the count.
 */
export function getStockLeft(productId, { excluding = null } = {}) {
    const product = products.find(({ id }) => id === productId);

    if (!product) return Infinity;

    const inCart = getCart()
        .filter((item) => item.id === productId && !isSameCartLine(item, excluding))
        .reduce((sum, item) => sum + item.quantity, 0);

    return Math.max(0, product.quantity - inCart);
}
