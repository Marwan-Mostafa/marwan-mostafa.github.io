const BUTTON_CLASS = `flex min-h-12 items-center justify-center rounded-full border border-black px-3 text-sm
  transition-colors hover:border-[#B88E2F] hover:bg-[#B88E2F] hover:text-white`;

export function CartDrawer() {
  return `
    <div id="cart-overlay" class="fixed inset-0 z-[60] hidden bg-black/40"></div>

    <div id="cart-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      inert
      class="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[420px]
             flex-col bg-white shadow-2xl transition-[translate] duration-300
             inert:invisible inert:translate-x-full motion-reduce:transition-none">

      <div class="flex items-center justify-between border-b border-[#D9D9D9] p-6">
        <h2 id="cart-drawer-title" class="text-2xl font-semibold">Shopping Cart</h2>

        <button id="close-cart" type="button" aria-label="Close cart"
          class="flex size-11 cursor-pointer items-center justify-center rounded-full text-xl text-gray-600
                 transition-colors hover:bg-gray-100 hover:text-black">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>

      <div id="cart-items" class="flex-1 overflow-y-auto p-6"></div>

      <div class="border-t border-[#D9D9D9] p-6">
        <div class="mb-6 flex justify-between">
          <span>Subtotal</span>
          <span id="cart-subtotal" class="font-semibold text-[#8A6A1F]"></span>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <a href="/pages/cart/cart.html" class="${BUTTON_CLASS}">Cart</a>
          <a href="/pages/checkout/checkout.html" class="${BUTTON_CLASS}">Checkout</a>
          <a href="/pages/comparison/comparison.html" class="${BUTTON_CLASS}">Comparison</a>
        </div>
      </div>
    </div>
  `;
}
