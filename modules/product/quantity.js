import { productState } from "../../state/productState.js";

export function setupQuantity(stock = Infinity) {
    const input = document.getElementById("qty-input");
    const decrease = document.getElementById("decrease-qty");
    const increase = document.getElementById("increase-qty");

    if (!input || !decrease || !increase) return;

    function setQuantity(quantity) {
        productState.quantity = Math.min(Math.max(1, quantity), Math.max(1, stock));
        input.value = productState.quantity;
        decrease.disabled = productState.quantity <= 1;
        increase.disabled = productState.quantity >= stock;
    }

    increase.addEventListener("click", () => setQuantity(productState.quantity + 1));
    decrease.addEventListener("click", () => setQuantity(productState.quantity - 1));

    setQuantity(1);
}
