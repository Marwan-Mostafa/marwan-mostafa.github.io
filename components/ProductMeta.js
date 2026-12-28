function getShareLinks(product) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`${product.name} | Furniro`);

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
  };
}

export function ProductMeta(product) {
  const shareLinks = getShareLinks(product);

  const tags = Array.isArray(product.tags)
    ? product.tags.join(", ")
    : product.tags || product.category;

  return `
    <div class="pt-10 mt-10 border-t border-[#D9D9D9]">

      <div class="space-y-4 text-sm">

        <div class="grid grid-cols-[90px_20px_1fr] items-center">

          <span class="text-[#666666]">
            SKU
          </span>

          <span class="text-[#666666]">
            :
          </span>

          <span class="text-[#666666] font-medium">
            ${product.sku ?? `SKU-${product.id}`}
          </span>

        </div>

        <div class="grid grid-cols-[90px_20px_1fr] items-center">

          <span class="text-[#666666]">
            Category
          </span>

          <span class="text-[#666666]">
            :
          </span>

          <span class="text-[#666666]">
            ${product.category}
          </span>

        </div>

        <div class="grid grid-cols-[90px_20px_1fr] items-center">

          <span class="text-[#666666]">
            Tags
          </span>

          <span class="text-[#666666]">
            :
          </span>

          <span class="text-[#666666]">
            ${tags}
          </span>

        </div>

        <div class="grid grid-cols-[90px_20px_1fr] items-center">

          <span class="text-[#666666]">
            Share
          </span>

          <span class="text-[#666666]">
            :
          </span>

          <div class="flex items-center gap-2 -ml-2 text-lg text-[#666666]">

            <a
              href="${shareLinks.facebook}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              class="grid size-9 place-items-center transition hover:text-[#B88E2F]">

              <i class="fa-brands fa-facebook-f"></i>

            </a>

            <a
              href="${shareLinks.linkedin}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              class="grid size-9 place-items-center transition hover:text-[#B88E2F]">

              <i class="fa-brands fa-linkedin-in"></i>

            </a>

            <a
              href="${shareLinks.x}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              class="grid size-9 place-items-center transition hover:text-[#B88E2F]">

              <i class="fa-brands fa-x-twitter"></i>

            </a>

          </div>

        </div>

      </div>

    </div>
  `;
}