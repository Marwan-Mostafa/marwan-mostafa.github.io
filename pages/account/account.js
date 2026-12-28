import { AccountLayout } from "../../components/account/AccountLayout.js";
import { AccountNav } from "../../components/account/AccountNav.js";
import { OrdersSection } from "../../components/account/sections/OrdersSection.js";
import { OverviewSection } from "../../components/account/sections/OverviewSection.js";
import { ProfileSection } from "../../components/account/sections/ProfileSection.js";
import { WishlistSection } from "../../components/account/sections/WishlistSection.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { renderFooter } from "../../components/Footer.js";
import { renderNavbar } from "../../components/Navbar.js";
import { showToast } from "../../components/Toast.js";
import { products } from "../../data/products.js";
import { reorder } from "../../modules/account/reorder.js";
import { quickAddToCart } from "../../modules/product/cardActions.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { SECTIONS, getSectionFromUrl, getSectionUrl } from "../../state/accountState.js";
import { getItemCount } from "../../state/cartState.js";
import { getOrders } from "../../state/orderState.js";
import { clearProfile, getProfile, saveProfile } from "../../state/profileState.js";
import { getWishlist, removeFromWishlist } from "../../state/wishlistState.js";

const VIEWS = {
    overview: OverviewSection,
    orders: OrdersSection,
    wishlist: WishlistSection,
    profile: ProfileSection,
};

const byId = (id) => document.getElementById(id);

function renderNav() {
    byId("account-nav").innerHTML = AccountNav({
        activeSection: getSectionFromUrl(),
        profile: getProfile(),
    });
}

function renderContent() {
    byId("account-content").innerHTML = VIEWS[getSectionFromUrl()]({
        profile: getProfile(),
        orders: getOrders(),
        wishlist: getWishlist(),
        cartCount: getItemCount(),
    });
}

function focusTitle() {
    byId("section-title").focus();
}

/** Shows the section in the URL, and keeps the keyboard focus somewhere useful. */
function showSection() {
    const section = getSectionFromUrl();
    const wasInMenu = byId("account-nav").contains(document.activeElement);
    const wasInContent = byId("account-content").contains(document.activeElement);

    renderNav();
    renderContent();

    const { label } = SECTIONS.find(({ id }) => id === section);
    document.title = `${section === "overview" ? "My Account" : label} | Furniro`;

    if (wasInMenu) byId("account-nav").querySelector('[aria-current="page"]').focus();
    if (wasInContent) focusTitle();
}

function openSection(event, link) {
    // Ctrl/Cmd/Shift + click must keep opening a new tab or window.
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();

    if (link.dataset.section === getSectionFromUrl()) return;

    // Safari does not focus a clicked link, and showSection looks at the focus.
    link.focus({ preventScroll: true });
    window.history.pushState(null, "", getSectionUrl(link.dataset.section));
    showSection();
}

function removeSaved(id) {
    const { name } = getWishlist().find((item) => String(item.id) === id);
    const buttons = () => [...document.querySelectorAll("[data-remove-saved]")];
    const index = buttons().findIndex((button) => button.dataset.removeSaved === id);

    removeFromWishlist(id);
    renderContent();

    const next = buttons()[index] ?? buttons().at(-1);

    if (next) next.focus();
    else focusTitle();

    showToast({ title: "Removed from wishlist", message: name });
}

function addSavedToCart(id) {
    const product = products.find((item) => String(item.id) === id);

    if (product) {
        quickAddToCart(product);
        return;
    }

    showToast({ type: "warning", title: "Not available", message: "We no longer sell this product." });
}

function orderAgain(number) {
    const { wanted, added } = reorder(getOrders().find((order) => order.number === number));
    const action = { label: "View cart", href: "/pages/cart/cart.html" };

    if (added === wanted) {
        showToast({ title: "Added to cart", message: "Everything from this order is in your cart.", action });
        return;
    }

    showToast({
        type: "warning",
        title: added ? "Partly added to cart" : "No more in stock",
        message: added
            ? `Added ${added} of ${wanted} items. The rest are out of stock.`
            : "Your cart already has every item we have from this order.",
        action,
    });
}

function setNameError(message) {
    const input = byId("profile-name");

    input.setAttribute("aria-invalid", String(Boolean(message)));
    byId("profile-name-error").textContent = message;
}

function submitProfile(form) {
    const details = Object.fromEntries(new FormData(form));

    if (!details.name.trim()) {
        setNameError("Enter your name.");
        byId("profile-name").focus();
        return;
    }

    try {
        saveProfile(details);
    } catch {
        showToast({
            type: "error",
            title: "Not saved",
            message: "Your browser is blocking storage for this site.",
        });
        return;
    }

    renderNav();
    renderContent();
    byId("profile-form").querySelector('[type="submit"]').focus();
    showToast({ title: "Profile saved", message: "Your details are saved on this device." });
}

function removeProfile() {
    clearProfile();
    renderNav();
    renderContent();
    byId("profile-name").focus();
    showToast({ title: "Details cleared", message: "Your name and location are no longer saved." });
}

function handleClick(event) {
    const target = event.target.closest(
        "[data-section], [data-remove-saved], [data-add-to-cart], [data-reorder], [data-clear-profile]"
    );

    if (!target) return;

    const { section, removeSaved: savedId, addToCart, reorder: orderNumber } = target.dataset;

    if (section) openSection(event, target);
    else if (savedId) removeSaved(savedId);
    else if (addToCart) addSavedToCart(addToCart);
    else if (orderNumber) orderAgain(orderNumber);
    else removeProfile();
}

function bootstrap() {
    const root = byId("account-root");

    byId("navbar-root").innerHTML = renderNavbar("account");
    byId("features-root").innerHTML = renderFeaturesSection();
    byId("footer-root").innerHTML = renderFooter();
    initPageShell();

    root.innerHTML = AccountLayout();
    showSection();

    root.addEventListener("click", handleClick);

    root.addEventListener("submit", (event) => {
        event.preventDefault();
        submitProfile(event.target);
    });

    root.addEventListener("input", (event) => {
        if (event.target.id === "profile-name") setNameError("");
    });

    window.addEventListener("popstate", showSection);
}

bootstrap();
