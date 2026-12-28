import { products as allProducts } from "../../data/products.js";
import { MAX_COMPARE } from "../../state/compareState.js";
import { ComparisonProductCard } from "./ComparisonProductCard.js";
import { ProductSelector } from "./ProductSelector.js";

function renderEmptySlot(comparedIds) {
  return `
    <div class="w-full max-w-[400px]">
      ${ProductSelector({
        products: allProducts,
        slot: comparedIds.length,
        unavailableIds: comparedIds,
      })}
    </div>
  `;
}

export function ComparisonCards(products = []) {
  const comparedIds = products.map(({ id }) => id);

  return `
    <div
      class="
      grid
      grid-cols-2
      gap-4
      sm:gap-8
      ">

      ${products
      .map((product, index) => ComparisonProductCard(product, index, comparedIds))
      .join("")}

      ${products.length < MAX_COMPARE ? renderEmptySlot(comparedIds) : ""}

    </div>
  `;
}
