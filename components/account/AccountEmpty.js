import { BUTTON } from "./accountStyles.js";

export function AccountEmpty({ icon, title, text }) {
    return `
        <div class="flex flex-col items-center py-10 text-center">
            <i class="${icon} text-5xl text-[#B88E2F]" aria-hidden="true"></i>
            <h3 class="mt-6 text-xl font-semibold text-[#3A3A3A]">${title}</h3>
            <p class="mt-2 max-w-[420px] leading-7 text-[#666666]">${text}</p>
            <a href="/pages/shop/shop.html" class="${BUTTON} mt-6">Browse the shop</a>
        </div>
    `;
}
