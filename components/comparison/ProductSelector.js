import { escapeHtml } from "../../utils/escapeHtml.js";

const SELECT_CLASS = `
comparison-product-selector
w-full
border
border-[#D9D9D9]
rounded-md
px-2
sm:px-4
py-3
cursor-pointer
outline-none
transition-all
duration-300
focus:border-[#B88E2F]
hover:border-[#B88E2F]
`;

/**
 * `unavailableIds` are products already used by another slot.
 * Without `currentProductId` the selector is an empty "Add A Product" slot.
 */
export function ProductSelector({
    currentProductId = null,
    products = [],
    slot = 0,
    unavailableIds = [],
}) {
    const selectId = `compare-slot-${slot}`;

    return `
    <div class="mt-5">

      <label for="${selectId}" class="block text-sm text-[#666666] mb-2">
        ${currentProductId ? "Choose Product" : "Add A Product"}
      </label>

      <select
        id="${selectId}"
        class="${SELECT_CLASS}"
        data-slot="${slot}">

        ${currentProductId ? "" : `<option value="" selected>Choose a product</option>`}

        ${products
            .filter((product) => !unavailableIds.includes(product.id))
            .map(
                (product) => `
            <option
              value="${product.id}"
              ${product.id === currentProductId ? "selected" : ""}>

              ${escapeHtml(product.name)} #${product.id}

            </option>
          `
            )
            .join("")}

      </select>

    </div>
  `;
}
