const BASE_BUTTON_CLASS = `
size-btn
w-10
h-10
rounded-lg
border
text-sm
font-medium
transition-all
duration-300
cursor-pointer
focus:outline-none
focus:ring-2
focus:ring-brand
focus:ring-offset-2
`;

const ACTIVE_CLASS = `
bg-brand-fill
border-brand
text-white
`;

const INACTIVE_CLASS = `
bg-surface
border-line-strong
text-ink
hover:border-brand
hover:bg-brand-fill
hover:text-white
`;

export function ProductSizeSelector(product) {

  const sizes = product.sizes ?? [];

  if (!sizes.length) return "";

  return `
    <div
      id="size-group"
      class="flex flex-wrap gap-3">

      ${sizes
      .map(
        (size, index) => `
            <button
              type="button"
              class="
                ${BASE_BUTTON_CLASS}
                ${index === 0 ? ACTIVE_CLASS : INACTIVE_CLASS}
              "
              data-size="${size}"
              aria-label="Select size ${size}"
              aria-pressed="${index === 0}">

              ${size}

            </button>
          `
      )
      .join("")}

    </div>
  `;
}