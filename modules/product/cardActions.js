import { showToast } from "../../components/Toast.js";
import {
    copyProductLink,
    handleProductCardAction,
    navigateToProduct,
} from "../../handlers/productCardActions.js";
import { addToCart } from "../../state/cartState.js";
import { toggleWishlist } from "../../state/wishlistState.js";
import { getStockLeft } from "../cart/stock.js";
import { compareProduct } from "../comparison/compareActions.js";

/** Same size and colour the product page preselects, so both share one cart line. */
export function withDefaultVariant(product) {
    return {
        ...product,
        quantity: 1,
        size: product.sizes?.[0] ?? null,
        color: product.colors?.[0]?.hex ?? null,
    };
}

/** Adds one unit in the default size and colour. Returns false when out of stock. */
export function quickAddToCart(product) {
    if (getStockLeft(product.id) < 1) {
        showToast({
            type: "warning",
            title: "No more in stock",
            message: `Your cart already has every ${product.name} we have.`,
            action: { label: "View cart", href: "/pages/cart/cart.html" },
        });
        return false;
    }

    const item = withDefaultVariant(product);

    addToCart(item);

    showToast({
        title: "Added to cart",
        message: item.size ? `${product.name}, size ${item.size}` : product.name,
        action: { label: "View cart", href: "/pages/cart/cart.html" },
    });

    return true;
}

function updateWishlistButton(event, product, isWishlisted) {
    const button = event.target.closest('[data-action="wishlist"]');

    if (!button) return;

    button.setAttribute("aria-pressed", String(isWishlisted));
    button.setAttribute(
        "aria-label",
        isWishlisted
            ? `Remove ${product.name} from wishlist`
            : `Add ${product.name} to wishlist`
    );

    const icon = button.querySelector("i");

    icon?.classList.toggle("fa-solid", isWishlisted);
    icon?.classList.toggle("fa-regular", !isWishlisted);
}

async function shareProduct(product) {
    const copied = await copyProductLink(product);

    if (copied) {
        showToast({
            title: "Link copied",
            message: `You can now share ${product.name}.`,
        });
    }
}

/** Runs the action of a clicked product card. Returns true when it handled the click. */
export function handleCardClick(event, products) {
    return handleProductCardAction(event, products, {
        onView: (product) => navigateToProduct(product.id),
        onAddToCart: quickAddToCart,
        onWishlist: (product) =>
            updateWishlistButton(event, product, toggleWishlist(product)),
        onCompare: (product) => compareProduct(product),
        onShare: shareProduct,
    });
}
