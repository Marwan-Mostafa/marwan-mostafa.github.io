export function renderCategoryCard({ id, label, image }) {
  return `
    <a href="/pages/shop/shop.html?category=${id}"
      class="group block text-center"
      aria-label="Browse ${label} category">
      <div class="overflow-hidden rounded-[10px]">
        <img
          src="${image}"
          alt=""
          loading="lazy"
          class="w-full aspect-[381/480] object-cover group-hover:scale-105 transition duration-700"
        />
      </div>
      <p class="mt-4 sm:mt-7 text-base sm:text-2xl font-semibold text-[#333333] group-hover:text-(--primary) transition-colors">
        ${label}
      </p>
    </a>
  `;
}