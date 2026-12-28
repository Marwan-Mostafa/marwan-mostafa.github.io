import { products } from "../../data/products.js";
import { quickAddToCart } from "../product/cardActions.js";

export function setupComparisonAddToCart() {
    document.querySelectorAll(".comparison-add-to-cart-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const productId = Number(button.dataset.productId);
            const product = products.find(({ id }) => id === productId);

            if (product) quickAddToCart(product);
        });
    });
}
