import { getLabel, getSpecValue } from "./comparisonHelpers.js";

export function ComparisonRow({
  groupKey,
  fieldKey,
  products,
}) {
  return `
    <div
      class="
        py-4 pr-2 text-left text-sm md:py-5 md:pr-6 md:text-base
        border-b
        border-[#E8E8E8]
        font-medium
        text-[#242424]">

      ${getLabel(fieldKey)}

    </div>

    ${products
      .map(
        (product) => `
          <div
            class=" break-words px-2 py-4 text-center text-sm md:px-6 md:py-5 md:text-base
              border-b border-[#E8E8E8]
              text-[#666666] leading-7">

            ${getSpecValue(
          product,
          groupKey,
          fieldKey
        )}
          </div>
        `).join("")}`
}