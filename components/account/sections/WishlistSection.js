import { escapeHtml } from "../../../utils/escapeHtml.js";
import { formatPrice } from "../../../utils/formatPrice.js";
import { BUTTON, CARD, HEADING } from "../accountStyles.js";
import { AccountEmpty } from "../AccountEmpty.js";

function renderProduct(product) {
    const id = escapeHtml(product.id);
    const name = escapeHtml(product.name);

    return `
        <li class="flex items-center gap-2 py-4 min-[360px]:gap-4">
            <img src="${escapeHtml(product.image)}" alt="" class="size-16 shrink-0 rounded-lg object-cover min-[360px]:size-20 sm:size-24">

            <div class="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <div>
                    <a href="/pages/singleProduct/singleProduct.html?id=${encodeURIComponent(product.id)}"
                        class="inline-block py-0.5 text-lg font-medium text-[#3A3A3A] hover:underline">${name}</a>
                    <p class="text-sm text-[#666666]">${escapeHtml(product.category)}</p>
                    <p class="mt-1 whitespace-nowrap font-semibold text-[#3A3A3A]">${formatPrice(product.price)}</p>
                </div>

                <button type="button" data-add-to-cart="${id}" aria-label="Add ${name} to cart"
                    class="${BUTTON} mt-3 whitespace-nowrap sm:mt-0">
                    Add to cart
                </button>
            </div>

            <button type="button" data-remove-saved="${id}" aria-label="Remove ${name} from wishlist"
                class="flex size-11 shrink-0 cursor-pointer items-center justify-center self-start rounded-full
                       text-[#666666] transition-colors hover:bg-red-50 hover:text-red-700 sm:self-center">
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
        </li>
    `;
}

export function WishlistSection({ wishlist }) {
    return `
        <section class="${CARD}" aria-labelledby="section-title">
            <h2 id="section-title" tabindex="-1" class="${HEADING}">My wishlist</h2>

            ${wishlist.length ? `
                <ul class="mt-4 divide-y divide-[#F0F0F0]">${wishlist.map(renderProduct).join("")}</ul>
            ` : AccountEmpty({
                icon: "fa-regular fa-heart",
                title: "Your wishlist is empty",
                text: "Tap the heart on any product to save it here.",
            })}
        </section>
    `;
}
