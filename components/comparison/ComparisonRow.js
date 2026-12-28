import { getLabel, getSpecValue } from "./comparisonHelpers.js";

export function ComparisonRow({
  groupKey,
  fieldKey,
  products,
}) {
  return `
    <div
      class="
        py-4 pe-2 text-start text-sm md:py-5 md:pe-6 md:text-base
        border-b
        border-line
        font-medium
        text-ink">

      ${getLabel(fieldKey)}

    </div>

    ${products
      .map(
        (product) => `
          <div
            class=" break-words px-2 py-4 text-center text-sm md:px-6 md:py-5 md:text-base
              border-b border-line
              text-muted leading-7">

            ${getSpecValue(
          product,
          groupKey,
          fieldKey
        )}
          </div>
        `).join("")}`
}