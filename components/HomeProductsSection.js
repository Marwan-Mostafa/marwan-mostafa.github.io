import { renderProductGrid } from "./ProductGrid.js";

const SHOP_ROUTE = "/pages/shop/shop.html";

export function renderHomeProducts({
    products = [],
    title = "Our Products",
    limit = 8,
}) {

    return `
        <section
            aria-labelledby="products-heading"
            class="w-full flex flex-col items-center py-16 px-4">

            <h2
                id="products-heading"
                class="text-3xl md:text-[40px] text-center font-bold text-[#3A3A3A] mb-8">

                ${title}

            </h2>

            ${renderProductGrid({
        products: products.slice(0, limit),
    })}

            <a
                href="${SHOP_ROUTE}"
                class="mt-12 border border-(--primary)
                       text-(--primary)
                       w-[245px] max-w-full py-3 text-center
                       font-semibold
                       hover:bg-(--primary)
                       hover:text-white
                       transition">

                Show More

            </a>

        </section>
    `
}