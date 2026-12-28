import { escapeHtml } from "../../utils/escapeHtml.js";
import { formatCurrency, TAX_LABEL } from "../../state/cartState.js";

function renderItem(item) {
    const variant = item.size ? ` (${item.size})` : "";

    return `
        <li class="flex justify-between gap-6 py-3 border-b border-[#F0F0F0]">
            <span>${escapeHtml(item.name)}${escapeHtml(variant)} × ${item.quantity}</span>
            <span class="whitespace-nowrap">${formatCurrency(item.price * item.quantity)}</span>
        </li>
    `;
}

export function OrderConfirmation(order) {
    return `
        <section class="mx-auto max-w-[640px] py-16 text-center"
            aria-labelledby="order-confirmation-title">

            <i class="fa-solid fa-circle-check text-6xl text-green-700" aria-hidden="true"></i>

            <h2 id="order-confirmation-title" tabindex="-1"
                class="mt-8 text-3xl font-semibold text-[#3A3A3A] outline-none">
                Order placed
            </h2>

            <p class="mt-3 text-[#666666] leading-7">
                Order number
                <strong id="order-number" class="text-[#3A3A3A]">${escapeHtml(order.number)}</strong>
            </p>

            <p class="mt-1 text-[#666666] leading-7">
                This is a demo store: no payment was taken and nothing will be shipped.
            </p>

            <ul class="mt-8 text-left text-[#3A3A3A]">
                ${order.items.map(renderItem).join("")}
            </ul>

            <p class="mt-4 flex justify-between text-[#666666]">
                <span>Subtotal</span>
                <span>${formatCurrency(order.subtotal)}</span>
            </p>

            <p class="mt-2 flex justify-between text-[#666666]">
                <span>${TAX_LABEL}</span>
                <span>${formatCurrency(order.tax)}</span>
            </p>

            <p class="mt-4 flex justify-between text-lg font-semibold text-[#3A3A3A]">
                <span>Total</span>
                <span>${formatCurrency(order.total)}</span>
            </p>

            <div class="mt-10 flex flex-wrap justify-center gap-4">
                <a href="/pages/shop/shop.html"
                    class="rounded-[15px] border border-[#3A3A3A] px-8 py-4 font-medium transition-colors
                           hover:border-[#B88E2F] hover:bg-[#B88E2F] hover:text-white">
                    Continue Shopping
                </a>
                <a href="/pages/account/account.html?section=orders"
                    class="rounded-[15px] px-8 py-4 font-medium underline">
                    View my orders
                </a>
            </div>

        </section>
    `;
}
