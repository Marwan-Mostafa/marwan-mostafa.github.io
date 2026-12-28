const WRAPPER_CLASS = `
bg-sand
rounded-sm
p-8
h-fit
`

const ROW_CLASS = `
flex
items-center
justify-between
`

const CHECKOUT_BUTTON_CLASS = `
block
w-full
mt-8
border
border-ink-strong
rounded-[15px]
py-4
text-center
text-ink-strong
font-medium
transition-all
duration-300
hover:bg-brand-fill
hover:border-brand
hover:text-white
`

import { TAX_LABEL } from "../../state/cartState.js";

export function CartSummary({
    subtotal = "",
    tax = "",
    total = "",
    checkoutDisabled = false,
} = {}) {

    return `
        <aside
            class="${WRAPPER_CLASS}"
            role="complementary"
            aria-labelledby="cart-summary-title">

            <h2 id="cart-summary-title" class="text-[32px] font-semibold text-center mb-10">
                Cart Totals
            </h2>

            <div class="${ROW_CLASS} mb-6">

                <span class="font-medium text-ink">
                    Subtotal
                </span>

                <span id="summary-subtotal"
                    class="text-muted">

                    ${subtotal}

                </span>

            </div>

            <div class="${ROW_CLASS} mb-6">
                <span class="font-medium text-ink">
                    ${TAX_LABEL}
                </span>

                <span id="summary-tax" class="text-muted">
                    ${tax}
                </span>
            </div>

            <div class="${ROW_CLASS}">

                <span class="font-medium text-ink">
                    Total
                </span>

                <span
                    id="summary-total"
                    class="text-brand text-xl font-semibold">

                    ${total}

                </span>

            </div>

            <a
                href="${checkoutDisabled ? "#" : "/pages/checkout/checkout.html"}"
                class="${CHECKOUT_BUTTON_CLASS}
                ${checkoutDisabled ? "pointer-events-none opacity-50" : ""}"
                aria-label="Proceed to checkout"
                aria-disabled="${checkoutDisabled}">

                Check Out

            </a>

        </aside>
    `;
}