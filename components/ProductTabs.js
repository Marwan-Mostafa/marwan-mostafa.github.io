import { ProductDescription } from "./ProductDescription.js";
import { ProductAdditionalInfo } from "./ProductAdditionalInfo.js";
import { ProductReviews } from "./ProductReviews.js";

const TAB_CLASS = `
tab-btn
relative
pb-3
flex-1
sm:flex-none
text-sm
sm:text-lg
font-medium
text-[#666666]
transition-all
duration-300
hover:text-black
`;

export function ProductTabs(product) {
  return `
    <section class="max-w-[1440px] mx-auto px-4 py-10 lg:py-16">

      <hr class="border-[#E8E8E8] mb-8 lg:mb-12">

      <div
        id="tabs"
        role="tablist"
        aria-label="Product details"
        class="flex items-stretch justify-center gap-3 sm:gap-12 mb-8 lg:mb-12">

        <button
          class="${TAB_CLASS} active cursor-pointer"
          id="tab-button-description"
          type="button"
          role="tab"
          aria-controls="tab-description"
          aria-selected="true"
          data-tab="description">

          Description

        </button>

        <button
          class="${TAB_CLASS} cursor-pointer"
          id="tab-button-additional"
          type="button"
          role="tab"
          aria-controls="tab-additional"
          aria-selected="false"
          tabindex="-1"
          data-tab="additional">

          Additional Information

        </button>

        <button
          class="${TAB_CLASS} cursor-pointer"
          id="tab-button-reviews"
          type="button"
          role="tab"
          aria-controls="tab-reviews"
          aria-selected="false"
          tabindex="-1"
          data-tab="reviews">

          Reviews (${product.reviews ?? 0})

        </button>

      </div>

      <div
        id="tab-description"
        role="tabpanel"
        aria-labelledby="tab-button-description"
        class="tab-content">

        ${ProductDescription(product)}

      </div>

      <div
        id="tab-additional"
        role="tabpanel"
        aria-labelledby="tab-button-additional"
        class="tab-content hidden">

        ${ProductAdditionalInfo(product)}

      </div>

      <div
        id="tab-reviews"
        role="tabpanel"
        aria-labelledby="tab-button-reviews"
        class="tab-content hidden">

        ${ProductReviews(product)}

      </div>

    </section>
  `;
}