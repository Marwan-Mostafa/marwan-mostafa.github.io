import {
    getCart,
    getSubtotal,
    removeFromCart,
    subscribe,
} from "../state/cartState.js";
import { escapeHtml } from "../utils/escapeHtml.js";
import { formatPrice } from "../utils/formatPrice.js";

const byId = (id) => document.getElementById(id);

let elementToRestoreFocus = null;

function renderItem(item, index) {
    const variant = item.size ? `Size ${escapeHtml(item.size)} · ` : "";

    return `
        <li class="mb-6 flex items-center gap-4">
            <img src="${escapeHtml(item.image)}" alt="" class="size-20 rounded-lg object-cover">

            <div class="min-w-0 flex-1">
                <h3 class="font-medium">${escapeHtml(item.name)}</h3>
                <p class="text-sm text-gray-600">
                    ${variant}${item.quantity} × ${formatPrice(item.price)}
                </p>
            </div>

            <button type="button" data-remove-line="${index}"
                aria-label="Remove ${escapeHtml(item.name)} from cart"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full
                       text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600">
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
        </li>
    `;
}

function renderCartDrawer() {
    const cart = getCart();

    byId("cart-items").innerHTML = cart.length
        ? `<ul>${cart.map(renderItem).join("")}</ul>`
        : `<p class="py-16 text-center text-gray-600">Your cart is empty.</p>`;

    byId("cart-subtotal").textContent = formatPrice(getSubtotal());
}

export function openCartDrawer() {
    const drawer = byId("cart-drawer");

    elementToRestoreFocus = document.activeElement;

    drawer.removeAttribute("inert");
    byId("cart-overlay").classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    byId("close-cart").focus({ preventScroll: true });
}

function closeCartDrawer() {
    const drawer = byId("cart-drawer");

    drawer.setAttribute("inert", "");
    byId("cart-overlay").classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    elementToRestoreFocus?.focus({ preventScroll: true });
}

/** Keeps Tab inside the open drawer and closes it with Escape. */
function handleKeydown(event) {
    if (event.key === "Escape") {
        closeCartDrawer();
        return;
    }

    if (event.key !== "Tab") return;

    const focusable = [...byId("cart-drawer").querySelectorAll("a[href], button")];
    const first = focusable[0];
    const last = focusable.at(-1);

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

export function setupCartDrawer() {
    const drawer = byId("cart-drawer");

    if (!drawer) return;

    byId("close-cart").addEventListener("click", closeCartDrawer);
    byId("cart-overlay").addEventListener("click", closeCartDrawer);
    drawer.addEventListener("keydown", handleKeydown);

    drawer.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove-line]");
        const item = button && getCart()[Number(button.dataset.removeLine)];

        if (!item) return;

        removeFromCart(item);
        byId("close-cart").focus();
    });

    subscribe(renderCartDrawer);
    renderCartDrawer();
}
