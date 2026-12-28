import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";

import { initPageShell } from "../../modules/shell/pageShell.js";

import { BillingForm } from "../../components/checkout/BillingForm.js";
import { CheckoutSidebar } from "../../components/checkout/CheckoutSidebar.js";
import { initCheckout } from "../../components/checkout/Checkoutcontroller.js";

import { OrderConfirmation } from "../../components/checkout/OrderConfirmation.js";
import { EmptyCart } from "../../components/cart/EmptyCart.js";

import {
    getCart,
    getSubtotal,
    getTax,
    getTotal,
    formatCurrency,
    clearCart,
    subscribe,
} from "../../state/cartState.js";
import { createOrder } from "../../state/orderState.js";

const navbarRoot = document.getElementById("navbar-root");
const footerRoot = document.getElementById("footer-root");
const featuresRoot = document.getElementById("featuresSection");

const billingRoot = document.getElementById("billing-form-root");
const sidebarRoot = document.getElementById("checkout-sidebar-root");

const checkoutContentRoot = document.getElementById("checkout-content");
const emptyStateRoot = document.getElementById("checkout-empty-state");

function buildSummaryItems(items) {
    return items.map((item) => ({
        ...item,
        formattedSubtotal: formatCurrency(
            item.price * item.quantity
        ),
    }));
}

function renderLayout() {
    navbarRoot.innerHTML = renderNavbar("checkout");

    footerRoot.innerHTML = renderFooter();

    featuresRoot.innerHTML = renderFeaturesSection();

    initPageShell();
}

function renderBillingForm() {
    if (!billingRoot) {
        return;
    }

    billingRoot.innerHTML = BillingForm();
}

function renderSidebar(items) {
    if (!sidebarRoot) {
        return;
    }

    const sidebarData = {
        items: buildSummaryItems(items),
        subtotal: formatCurrency(getSubtotal()),
        tax: formatCurrency(getTax()),
        total: formatCurrency(getTotal()),
        checkoutDisabled: items.length === 0,
    };

    sidebarRoot.innerHTML = CheckoutSidebar(sidebarData);
}

function renderEmptyState(items) {
    if (!checkoutContentRoot || !emptyStateRoot) {
        console.warn(
            "[checkout] Missing checkout container elements."
        );
        return;
    }

    const isEmpty = items.length === 0;

    checkoutContentRoot.classList.toggle(
        "hidden",
        isEmpty
    );

    emptyStateRoot.classList.toggle(
        "hidden",
        !isEmpty
    );

    emptyStateRoot.innerHTML = isEmpty
        ? EmptyCart()
        : "";
}

function renderPage() {
    const cartItems = getCart();

    renderEmptyState(cartItems);

    if (cartItems.length === 0) {
        return;
    }

    renderBillingForm();

    renderSidebar(cartItems);

    initCheckout({
        formContainer: billingRoot,
        sidebarRoot,
        onPlaceOrder: placeOrder,
    });
}

/**
 * Saves the order first, then empties the cart. If saving fails the error
 * reaches the checkout controller and the cart stays as it was.
 */
async function placeOrder({ paymentMethod }) {
    const items = getCart();

    if (items.length === 0) {
        return;
    }

    const order = createOrder({
        items,
        subtotal: getSubtotal(),
        tax: getTax(),
        total: getTotal(),
        paymentMethod,
    });

    // Stop re-rendering before the cart changes, or the empty-cart
    // message would replace the confirmation.
    unsubscribeFromCart();
    clearCart();
    renderConfirmation(order);
}

function renderConfirmation(order) {
    checkoutContentRoot.classList.add("hidden");
    emptyStateRoot.classList.remove("hidden");
    emptyStateRoot.innerHTML = OrderConfirmation(order);

    const title = document.getElementById("order-confirmation-title");

    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: "center" });
}

let unsubscribeFromCart = () => { };

function subscribeToCartUpdates() {
    unsubscribeFromCart = subscribe(renderPage);
}

function bootstrap() {
    renderLayout();

    subscribeToCartUpdates();

    renderPage();
}

bootstrap();