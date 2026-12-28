import { escapeHtml } from "../../../utils/escapeHtml.js";
import { formatPrice } from "../../../utils/formatPrice.js";
import { getPaymentLabel } from "../../checkout/PaymentSection.js";
import { BUTTON, CARD, HEADING } from "../accountStyles.js";
import { AccountEmpty } from "../AccountEmpty.js";
import { formatItemCount, formatOrderDate, formatVariant } from "../orderDetails.js";

function renderItem(item) {
    const variant = formatVariant(item);

    return `
        <li class="flex items-center gap-4 py-3">
            <img src="${escapeHtml(item.image)}" alt="" class="size-16 shrink-0 rounded-lg object-cover">
            <div class="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <div>
                    <a href="/pages/singleProduct/singleProduct.html?id=${encodeURIComponent(item.id)}"
                        class="inline-block py-0.5 font-medium text-ink hover:underline">${escapeHtml(item.name)}</a>
                    <p class="text-sm text-muted">
                        ${variant ? `${escapeHtml(variant)} · ` : ""}<span class="whitespace-nowrap">${item.quantity} × ${formatPrice(item.price)}</span>
                    </p>
                </div>
                <p class="whitespace-nowrap text-ink">${formatPrice(item.price * item.quantity)}</p>
            </div>
        </li>
    `;
}

function renderRow(label, value, className = "text-muted") {
    return `
        <div class="flex justify-between gap-4 ${className}">
            <dt>${label}</dt>
            <dd class="text-right">${value}</dd>
        </div>
    `;
}

/** The newest order starts open. */
function renderOrder(order, index) {
    const number = escapeHtml(order.number);
    const payment = getPaymentLabel(order.paymentMethod);

    return `
        <li>
            <details class="group rounded-2xl border border-line" ${index === 0 ? "open" : ""}>
                <summary class="flex cursor-pointer list-none items-center gap-3 rounded-2xl p-4 transition-colors
                                hover:bg-cream sm:gap-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                    <span class="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <span>
                            <span class="block font-medium text-ink">${number}</span>
                            <span class="block text-sm text-muted">
                                ${formatOrderDate(order)} · ${formatItemCount(order)}
                            </span>
                        </span>
                        <span class="whitespace-nowrap font-semibold text-ink">${formatPrice(order.total)}</span>
                    </span>
                    <i class="fa-solid fa-chevron-down text-sm text-muted transition-transform group-open:rotate-180"
                        aria-hidden="true"></i>
                </summary>

                <div class="border-t border-line p-4 sm:p-5">
                    <ul class="divide-y divide-line">${order.items.map(renderItem).join("")}</ul>

                    <dl class="mt-4 flex flex-col gap-2 border-t border-line pt-4">
                        ${payment ? renderRow("Payment", payment) : ""}
                        ${renderRow("Subtotal", formatPrice(order.subtotal))}
                        ${renderRow("Tax", formatPrice(order.tax))}
                        ${renderRow("Total", formatPrice(order.total), "text-lg font-semibold text-ink")}
                    </dl>

                    <button type="button" data-reorder="${number}" aria-label="Order ${number} again"
                        class="${BUTTON} mt-5 w-full sm:w-auto">
                        <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
                        Order again
                    </button>
                </div>
            </details>
        </li>
    `;
}

export function OrdersSection({ orders }) {
    return `
        <section class="${CARD}" aria-labelledby="section-title">
            <h2 id="section-title" tabindex="-1" class="${HEADING}">My orders</h2>

            ${orders.length ? `
                <p class="mt-2 leading-7 text-muted">
                    This is a demo store: no payment is taken and nothing is shipped.
                </p>
                <ul class="mt-6 flex flex-col gap-4">${orders.map(renderOrder).join("")}</ul>
            ` : AccountEmpty({
                icon: "fa-solid fa-box-open",
                title: "No orders yet",
                text: "When you place an order, you can see its products and total here.",
            })}
        </section>
    `;
}
