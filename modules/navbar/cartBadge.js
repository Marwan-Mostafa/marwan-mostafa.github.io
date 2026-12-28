import { getItemCount, subscribe } from "../../state/cartState.js";
import { setNavbarBadge } from "./badge.js";

function render() {
    setNavbarBadge("cart-badge", "Cart", getItemCount());
}

export function setupCartBadge() {
    render();
    subscribe(render);
}
