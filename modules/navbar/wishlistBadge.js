import { getWishlistCount, subscribeWishlist } from "../../state/wishlistState.js";
import { setNavbarBadge } from "./badge.js";

function render() {
    setNavbarBadge("wishlist-count", "Wishlist", getWishlistCount());
}

export function setupWishlistBadge() {
    render();
    subscribeWishlist(render);
}
