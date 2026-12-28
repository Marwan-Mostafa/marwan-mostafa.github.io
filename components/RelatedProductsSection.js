import { renderProductGrid } from "./ProductGrid.js";
const MAX_RELATED_PRODUCTS = 4;

/** Different designs only, with the same room first. */
function getRelatedProducts(currentProduct, products) {
  const byName = new Map();

  products.forEach((product) => {
    if (product.name !== currentProduct.name && !byName.has(product.name)) {
      byName.set(product.name, product);
    }
  });

  const isSameRoom = (product) => Number(product.room === currentProduct.room);

  return [...byName.values()]
    .sort((a, b) => isSameRoom(b) - isSameRoom(a))
    .slice(0, MAX_RELATED_PRODUCTS);
}

export function RelatedProducts(currentProduct, products) {

  const relatedProducts = getRelatedProducts(currentProduct, products);

  return `
    <section class="w-full flex justify-center py-16 px-4">

      <div class="w-full max-w-[1236px]">

        <h2
          class="text-center text-3xl md:text-[40px] font-bold text-[#3A3A3A] mb-10">

          Related Products

        </h2>

        ${renderProductGrid({ products: relatedProducts, viewMode: "grid" })}

        <div class="flex justify-center mt-10">

          <a
            href="/pages/shop/shop.html"
            class="
              border
              border-(--primary)
              text-(--primary)
              w-[245px]
              max-w-full
              text-center
              py-3
              font-semibold
              transition-all
              duration-300
              hover:bg-(--primary)
              hover:text-white
              hover:-translate-y-1
              active:scale-95">

            Show More

          </a>

        </div>

      </div>

    </section>
  `;
}