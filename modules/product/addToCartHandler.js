import { showToast } from "../../components/Toast.js";
import { addToCart } from "../../state/cartState.js";
import { productState } from "../../state/productState.js";
import { getStockLeft } from "../cart/stock.js";
import { openCartDrawer } from "../cartDrawer.js";

export function setupAddToCart(product) {
    document.getElementById("add-to-cart-btn")?.addEventListener("click", () => {
        const stockLeft = getStockLeft(product.id);

        if (productState.quantity > stockLeft) {
            showToast({
                type: "warning",
                title: "Not enough in stock",
                message: stockLeft > 0
                    ? `You can add ${stockLeft} more to your cart.`
                    : `Your cart already has every ${product.name} we have.`,
                action: { label: "View cart", href: "/pages/cart/cart.html" },
            });
            return;
        }

        addToCart({
            id: product.id,
            name: product.name,
            image: productState.selectedImage || product.image,
            price: product.price,
            quantity: productState.quantity,
            size: productState.selectedSize,
            color: productState.selectedColor,
        });

        openCartDrawer();
    });
}
