import { escapeHtml } from "../utils/escapeHtml.js";
import { formatPrice } from "../utils/formatPrice.js";
import { isInWishlist } from "../state/wishlistState.js";

const SINGLE_PRODUCT_PAGE_PATH = "../singleProduct/singleProduct.html";

const ACTION_BUTTON_CLASS = `
quick-action
inline-flex
items-center
gap-1
min-h-11
cursor-pointer
hover:text-[#F3D38A]
transition-colors
`;

const ACTION_LABELS = {
  wishlist: "Like",
  compare: "Compare",
  share: "Share",
};


const PRODUCT_ACTIONS = {
  viewProduct: "view-product",
  addToCart: "add-to-cart",
};



function trimClassList(classList) {
  return classList.split(/\s+/).filter(Boolean).join(" ");
}

function buildSingleProductUrl(id) {
  return `${SINGLE_PRODUCT_PAGE_PATH}?id=${encodeURIComponent(id)}`;
}

function renderBadge({ discount, isNew }) {
  if (!discount && !isNew) return "";

  const label = discount ? escapeHtml(discount) : "New";
  const color = discount ? "bg-[#E97171]" : "bg-[#2EC1AC]";

  return `
        <span
            class="absolute top-3 right-3 lg:top-6 lg:right-6 flex items-center justify-center size-10 lg:size-12 rounded-full ${color} text-white text-xs lg:text-sm font-medium">
            ${label}${discount ? '<span class="sr-only"> off</span>' : ""}
        </span>
    `;
}


function renderOldPrice(oldPrice, price) {
  if (!oldPrice || oldPrice <= price) return "";

  return `
        <span class="text-xs sm:text-sm min-[1400px]:text-base text-[#B0B0B0] line-through">
            ${formatPrice(oldPrice)}
        </span>
    `;
}


function renderActionButton({
  action,
  icon,
  label,
  productId,
  pressed = null,
}) {
  const ariaPressed = pressed === null ? "" : `aria-pressed="${pressed}"`;

  return `
        <button
            type="button"
            class="${trimClassList(ACTION_BUTTON_CLASS)}"
            aria-label="${escapeHtml(label)}"
            data-action="${action}"
            data-id="${escapeHtml(productId)}"
            ${ariaPressed}
        >
            <i class="${icon}" aria-hidden="true"></i>
            <span class="action-label">${ACTION_LABELS[action]}</span>

        </button>
    `;
}

function renderProductMedia({ safeName, safeImage, discount, isNew }) {
  return `
      <div class="relative overflow-hidden">
        <img
        src="${safeImage}"
        alt="${safeName}"
        loading="lazy"
        decoding="async"
        class="w-full aspect-[285/301] object-cover"/>

        ${renderBadge({ discount, isNew })}
      </div>
  `;
}


function renderQuickActions({
  id,
  name,
  safeId,
  safeName,
  wishlistIcon,
  wishlistLabel,
  wishlistActive,
}) {
  return `
      <div class="quick-actions absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#3A3A3A]/72 opacity-0 pointer-events-none group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 transition-opacity duration-300">

      <button
      type="button"
      class="add-to-cart-btn w-[202px] max-w-[85%] h-12 bg-white text-base font-semibold text-(--primary)
      cursor-pointer transition-colors hover:bg-(--primary) hover:text-white"
      aria-label="Add ${safeName} to cart"
      data-action="${PRODUCT_ACTIONS.addToCart}"
      data-id="${safeId}">

      <i class="touch-icon fa-solid fa-cart-plus" aria-hidden="true"></i>
      <span class="action-label">Add to cart</span>
      </button>

      <div class="quick-links flex flex-wrap justify-center gap-x-4 text-white text-sm font-semibold">

      ${renderActionButton({
    action: "share",
    icon: "fa-solid fa-share-nodes",
    label: `Share ${name}`,
    productId: id,
  })}

      ${renderActionButton({
    action: "compare",
    icon: "fa-solid fa-arrow-right-arrow-left",
    label: `Compare ${name}`,
    productId: id,
  })}

      ${renderActionButton({
    action: "wishlist",
    icon: wishlistIcon,
    label: wishlistLabel,
    productId: id,
    pressed: wishlistActive,
  })}

      </div>

      </div>
  `;
}


function renderProductInfo({
  safeId,
  safeName,
  safeCategory,
  productUrl,
  formattedPrice,
  oldPrice,
  price,
}) {
  return `
      <div class="flex-1 px-3 pt-3 pb-4 sm:px-4 sm:pt-4 lg:pb-7">

        <h3 class="font-semibold text-base sm:text-xl xl:text-2xl leading-tight text-[#3A3A3A]">
        <a
            href="${productUrl}"
            class="product-link after:absolute after:inset-0"
            data-action="${PRODUCT_ACTIONS.viewProduct}"
            data-id="${safeId}">
        ${safeName}
        </a>
        </h3>

        <p class="mt-2 text-xs sm:text-sm xl:text-base font-medium text-[#898989]">
        ${safeCategory}
        </p>

        <div class="mt-2 flex flex-wrap items-baseline gap-x-3 min-[1400px]:gap-x-4">

        <span class="font-semibold text-sm sm:text-lg min-[1400px]:text-xl text-[#3A3A3A]">
        ${formattedPrice}
        </span>

        ${renderOldPrice(oldPrice, price)}

      </div>

      </div>
  `;
}


export function renderProductCard(product) {
  const { id, name, image, category, price, oldPrice, discount, isNew } = product;

  const safeId = escapeHtml(id);
  const safeName = escapeHtml(name);
  const safeCategory = escapeHtml(category);
  const safeImage = escapeHtml(image);
  const productUrl = buildSingleProductUrl(id);

  const formattedPrice = formatPrice(price);

  const wishlistActive = isInWishlist(id);

  const wishlistIcon = wishlistActive
    ? "fa-solid fa-heart"
    : "fa-regular fa-heart";

  const wishlistLabel = wishlistActive
    ? `Remove ${name} from wishlist`
    : `Add ${name} to wishlist`;

  return `
      <article
      class="group product-card relative flex flex-col overflow-hidden bg-[#F4F5F7]"
      data-id="${safeId}">

      <div class="product-media">

      ${renderProductMedia({ safeName, safeImage, discount, isNew })}

      ${renderQuickActions({
    id,
    name,
    safeId,
    safeName,
    wishlistIcon,
    wishlistLabel,
    wishlistActive,
  })}

      </div>

      ${renderProductInfo({
    safeId,
    safeName,
    safeCategory,
    productUrl,
    formattedPrice,
    oldPrice,
    price,
  })}

      </article>
          `;
}