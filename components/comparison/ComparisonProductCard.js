import { formatPrice } from "../../utils/formatPrice.js";
import { products } from "../../data/products.js";
import { ProductSelector } from "./ProductSelector.js";

function renderStars(rating) {

  const fullStars = Math.round(rating);

  return Array.from(
    { length: 5 },
    (_, index) => `
      <i
        class="
          fa-solid fa-star
          ${index < fullStars
        ? "text-[#FFC700]"
        : "text-[#D9D9D9]"
      }
        ">
      </i>
    `
  ).join("");

}

export function ComparisonProductCard(product = {}, slot = 0, comparedIds = []) {

  if (!product.id) return "";

  return `
    <article
      class="w-full min-w-0 max-w-[400px] flex flex-col">

      <div
        class="
          bg-[#F9F1E7]
          rounded-xl
          overflow-hidden
          aspect-square
          flex
          items-center
          justify-center
          p-2
          sm:p-5
        ">

        <img
          src="${product.image}"
          alt="${product.name}"
          class="
            w-full
            h-full
            object-contain
          ">

      </div>

      <h3
        class="
          mt-4
          text-lg
          sm:text-2xl
          font-semibold
        ">

        ${product.name}

      </h3>

      <p
        class="
          mt-2
          text-base
          sm:text-lg
          font-medium
        ">

        ${formatPrice(product.price)}

      </p>

      <div
        class="
          flex
          flex-wrap
          items-center
          gap-2
          mt-2
          text-sm
          sm:text-base
        ">

        <span>${product.rating}</span>

        <div class="flex gap-1">

          ${renderStars(product.rating)}

        </div>

        <span class="hidden sm:inline text-[#666666]">|</span>

        <span
          class="
            text-sm
            text-[#666666]
          ">

          ${product.reviews} Reviews

        </span>

      </div>

      ${ProductSelector({
    currentProductId: product.id,
    products,
    slot,
    unavailableIds: comparedIds.filter((id) => id !== product.id),
  })}

      <button
        type="button"
        class="mt-3 min-h-11 w-fit cursor-pointer text-sm underline hover:text-red-600"
        data-remove-compare="${product.id}"
        aria-label="Remove ${product.name} from comparison">
        Remove
      </button>

    </article>
  `;
}