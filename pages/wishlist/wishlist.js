import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { WishlistLayout } from "../../components/wishlist/WishlistLayout.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { handleCardClick } from "../../modules/product/cardActions.js";
import {
    getWishlist,
    subscribeWishlist,
} from "../../state/wishlistState.js";

function setHtml(rootId, html) {
    const root = document.getElementById(rootId);

    if (!root) {
        console.warn(`[wishlist] Missing root element: #${rootId}`);
        return;
    }

    root.innerHTML = html;
}

function renderLayout() {
    setHtml("navbar-root", renderNavbar("wishlist"));
    setHtml("features-root", renderFeaturesSection());
    setHtml("footer-root", renderFooter());
}

function renderWishlist() {
    const products = getWishlist();
    setHtml("wishlist-root", WishlistLayout({ products }));
}

function handleClick(event) {
    handleCardClick(event, getWishlist());
}

function bindEvents() {
    const wishlistRoot = document.getElementById("wishlist-root");

    if (!wishlistRoot) {
        console.warn("[wishlist] Missing root element: #wishlist-root");
        return;
    }

    wishlistRoot.addEventListener("click", handleClick);
}

function bootstrap() {
    renderLayout();
    renderWishlist();
    bindEvents();
    initPageShell();
    subscribeWishlist(renderWishlist);
}

bootstrap();