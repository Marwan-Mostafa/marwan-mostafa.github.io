import { formatPrice } from "../../utils/formatPrice.js";
import { escapeHtml } from "../../utils/escapeHtml.js";

const ROW_CLASS = `
cart-row
grid
grid-cols-[96px_minmax(0,1fr)_44px]
md:grid-cols-[96px_minmax(0,1fr)_130px_80px_140px_44px]
items-center
gap-x-4
gap-y-2
py-6
border-b
border-[#F0F0F0]
`;

const IMAGE_WRAPPER_CLASS = `
w-24
h-24
bg-[#F9F1E7]
rounded-xl
flex
items-center
justify-center
overflow-hidden
`;

const QUANTITY_INPUT_CLASS = `
cart-quantity
w-[72px]
h-12
border
border-[#D9D9D9]
rounded-md
text-center
outline-none
transition-all
duration-300
focus:border-[#B88E2F]
focus:ring-2
focus:ring-[#B88E2F]/20
`;

const REMOVE_BUTTON_CLASS = `
remove-cart-item
group
flex
items-center
justify-center
text-[#B88E2F]
hover:text-red-500
transition-all
duration-300
cursor-pointer
`;

function renderVariant(size, color) {
    if (!size && !color) return "";

    return `
        <p class="mt-1 flex items-center gap-2 text-sm text-[#666666]">
            ${size ? `<span>Size: ${escapeHtml(size)}</span>` : ""}
            ${color ? `
                <span class="inline-block size-4 rounded-full border border-[#D9D9D9]"
                    style="background-color:${escapeHtml(color)}"
                    role="img"
                    aria-label="Selected colour"></span>
            ` : ""}
        </p>
    `;
}

export function CartRow({
    id,
    image,
    name,
    price,
    quantity,
    size,
    color,
}) {
    const lineAttributes = `
                data-product-id="${escapeHtml(id)}"
                data-size="${escapeHtml(size)}"
                data-color="${escapeHtml(color)}"`;
    const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
    const safePrice = Number.isFinite(price) ? price : 0;
    const subtotal = safePrice * safeQuantity;

    return `
        <li
            class="${ROW_CLASS}"
            ${lineAttributes}>

            <div class="${IMAGE_WRAPPER_CLASS} row-span-4 self-start md:row-span-1">
                <img
                    src="${escapeHtml(image)}"
                    alt=""
                    class="w-full h-full object-contain"
                    loading="lazy">
            </div>

            <div>
                <h3
                    class="text-[#3A3A3A] font-medium leading-6 line-clamp-2">
                    ${escapeHtml(name)}
                </h3>
                ${renderVariant(size, color)}
            </div>

            <p class="col-start-2 text-[#666666] md:col-start-auto">
                ${formatPrice(safePrice)}
            </p>

            <input
                type="number"
                min="1"
                step="1"
                inputmode="numeric"
                value="${quantity}"
                class="${QUANTITY_INPUT_CLASS} col-start-2 md:col-start-auto"
                ${lineAttributes}
                aria-label="Quantity for ${escapeHtml(name)}"
            >

            <p class="col-start-2 font-medium text-[#3A3A3A] md:col-start-auto">
                ${formatPrice(subtotal)}
            </p>

            <button
                type="button"
                class="${REMOVE_BUTTON_CLASS} col-start-3 row-start-1 size-11 md:col-start-auto md:row-start-auto"
                ${lineAttributes}
                aria-label="Remove ${escapeHtml(name)} from cart"
                title="Remove product">
                
                <i class="fa-solid fa-trash transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                ></i>
            </button>

        </li>
    `
}