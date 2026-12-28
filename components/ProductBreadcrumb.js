export function ProductBreadcrumb(product) {
  return `
    <section class="bg-[#F9F1E7] py-5">

      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 flex items-center gap-6 text-sm">

        <a
          href="../../pages/home/home.html"
          class="py-1 text-gray-500 hover:text-[#B88E2F] transition">

          Home

        </a>

        <i class="fa-solid fa-chevron-right text-xs text-gray-400" aria-hidden="true"></i>

        <a
          href="../../pages/shop/shop.html"
          class="py-1 text-gray-500 hover:text-[#B88E2F] transition">

          Shop

        </a>

        <i class="fa-solid fa-chevron-right text-xs text-gray-400" aria-hidden="true"></i>

        <span class="font-medium text-gray-900">
          ${product.name}
        </span>

      </div>

    </section>
  `;
}