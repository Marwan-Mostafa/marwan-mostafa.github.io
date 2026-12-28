import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { showToast } from "../../components/Toast.js";
import { getStockLeft } from "../../modules/cart/stock.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { CartRows } from "../../components/cart/CartRows.js";
import { CartSummary } from "../../components/cart/CartSummary.js";
import { EmptyCart } from "../../components/cart/EmptyCart.js";

import {
    getCart,
    getSubtotal,
    getTax,
    getTotal,
    updateQuantity,
    removeFromCart,
    formatCurrency,
} from "../../state/cartState.js";

const navbarRoot = document.getElementById("navbar-root");
const footerRoot = document.getElementById("footer-root");
const featuresRoot = document.getElementById("featuresSection");
const cartContentRoot = document.getElementById("cart-content");
const emptyStateRoot = document.getElementById("cart-empty-state");
const cartRowsRoot = document.getElementById("cart-rows");
const summaryRoot = document.getElementById("cart-summary-root");



function renderLayout() {
    navbarRoot.innerHTML = renderNavbar("cart");
    footerRoot.innerHTML = renderFooter();
    featuresRoot.innerHTML = renderFeaturesSection();
}


function renderRows(items) {

    if (!cartRowsRoot) return;

    cartRowsRoot.innerHTML = CartRows(items);

}


function renderSummary(items) {

    if (!summaryRoot) return;

    summaryRoot.innerHTML = CartSummary({

        subtotal: formatCurrency(getSubtotal()),

        tax: formatCurrency(getTax()),

        total: formatCurrency(getTotal()),

        checkoutDisabled: items.length === 0,

    })

}

function renderEmptyState(items) {

    if (!cartContentRoot || !emptyStateRoot) return;

    if (items.length === 0) {

        cartContentRoot.classList.add("hidden");

        emptyStateRoot.classList.remove("hidden");

        emptyStateRoot.innerHTML = EmptyCart();

        return;

    }

    cartContentRoot.classList.remove("hidden");

    emptyStateRoot.classList.add("hidden");

}

function renderPage() {

    const items = getCart();

    renderEmptyState(items);

    if (items.length === 0) return;

    renderRows(items);

    renderSummary(items);

}


// A cart line is one product in one size and one colour, not just an id.
function findLine({ productId, size, color }) {
    return getCart().find((item) =>
        String(item.id) === productId &&
        (item.size ?? "") === size &&
        (item.color ?? "") === color
    );
}


function handleQuantityChange(event) {

    const input = event.target.closest(".cart-quantity");

    if (!input) return;

    const item = findLine(input.dataset);

    if (!item) return;

    const requested = Math.max(1, Math.floor(Number(input.value)) || 1);
    const stock = Math.max(1, getStockLeft(item.id, { excluding: item }));
    const quantity = Math.min(requested, stock);

    if (requested > stock) {
        showToast({
            type: "warning",
            title: "Not enough in stock",
            message: `Only ${stock} of this ${item.name} can be in your cart.`,
        });
    }

    updateQuantity(item, quantity);

}


function handleRemove(event) {

    const button = event.target.closest(".remove-cart-item");

    if (!button) return;

    const item = findLine(button.dataset);

    if (!item) return;

    removeFromCart(item);

}

function bindEvents() {

    if (!cartRowsRoot) return;

    cartRowsRoot.addEventListener(

        "change",

        handleQuantityChange

    );

    cartRowsRoot.addEventListener(

        "click",

        handleRemove

    );

}

function subscribeToCartUpdates() {

    window.addEventListener(

        "cart:updated",

        renderPage

    );

}

function bootstrap() {

    renderLayout()
    initPageShell()
    renderPage()
    bindEvents()
    subscribeToCartUpdates()
}

bootstrap()