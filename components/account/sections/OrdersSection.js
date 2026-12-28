import { getOrders } from "../../../state/orderState.js";
import { formatCurrency } from "../../../state/cartState.js";
import { escapeHtml } from "../../../utils/escapeHtml.js";

const WRAPPER_CLASS = `
bg-white
rounded-[20px]
border
border-[#F2F2F2]
shadow-sm
p-6
sm:p-10
`;

const TITLE_CLASS = `
text-[28px]
font-semibold
text-[#3A3A3A]
mb-8
`;

const CONTENT_CLASS = `
flex
flex-col
`;

const EMPTY_STATE_CLASS = `
text-[#666666]
text-[16px]
leading-7
`;

const CONTENT_ID = "account-orders-content";

function trimClassList(classList) {
    return classList
        .split(/\s+/)
        .filter(Boolean)
        .join(" ");
}

function renderEmptyState() {
    return `
        <p
            class="${trimClassList(EMPTY_STATE_CLASS)}"
            aria-live="polite">

            You haven't placed any orders yet.
            Your future orders will appear here.

        </p>
    `;
}

function renderOrder(order) {
    const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const date = new Date(order.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" });

    return `
        <li class="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-[#F0F0F0]">
            <div>
                <p class="font-medium text-[#3A3A3A]">${escapeHtml(order.number)}</p>
                <p class="text-sm text-[#666666]">${escapeHtml(date)} · ${count} ${count === 1 ? "item" : "items"}</p>
            </div>
            <p class="font-semibold text-[#3A3A3A]">${formatCurrency(order.total)}</p>
        </li>
    `;
}

function renderOrders() {
    const orders = getOrders();

    return orders.length
        ? `<ul>${orders.map(renderOrder).join("")}</ul>`
        : renderEmptyState();
}

/**
 * Renders the orders section inside
 * the account dashboard.
 */
export function OrdersSection() {

    return `

        <section
            class="${trimClassList(WRAPPER_CLASS)}"
            aria-labelledby="orders-section-title">

            <h2
                id="orders-section-title"
                class="${trimClassList(TITLE_CLASS)}">

                My Orders

            </h2>

            <div
                id="${CONTENT_ID}"
                class="${trimClassList(CONTENT_CLASS)}">

                ${renderOrders()}

            </div>

        </section>

    `;

}