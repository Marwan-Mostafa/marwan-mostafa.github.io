const WRAPPER_CLASS = `
flex
flex-col
items-center
justify-center
text-center

px-6
py-24

rounded-[20px]

border
border-line

bg-subtle
`;

const ICON_WRAPPER_CLASS = `
w-24
h-24

flex
items-center
justify-center

rounded-full

bg-sand-strong

text-brand

text-[40px]

mb-8
`;

const TITLE_CLASS = `
text-[32px]
font-semibold
text-ink

mb-4
`;

const DESCRIPTION_CLASS = `
max-w-[520px]

text-muted

leading-8

mb-10
`;

const BUTTON_CLASS = `
inline-flex
items-center
justify-center

h-14

px-10

rounded-[12px]

bg-brand-fill

text-white

font-medium

transition-all
duration-300

hover:bg-brand-fill-hover
hover:-translate-y-[2px]

focus:outline-none
focus:ring-4
focus:ring-brand/30
`;

const CONTINUE_SHOPPING_URL = "/pages/shop/shop.html";

const EMPTY_TITLE_TEXT = "Your wishlist is empty";

const EMPTY_DESCRIPTION_TEXT = `
    You haven't added any products yet.
    Explore our collection and save your
    favorite products to your wishlist.
`;

const CONTINUE_SHOPPING_LABEL = "Continue Shopping";


function trimClassList(classList) {
    return classList
        .split(/\s+/)
        .filter(Boolean)
        .join(" ");
}

export function WishlistEmpty() {

    return `

        <section
            class="${trimClassList(WRAPPER_CLASS)}"
            aria-labelledby="wishlist-empty-title">

            <div
                class="${trimClassList(ICON_WRAPPER_CLASS)}"
                aria-hidden="true">

                <i class="fa-regular fa-heart"></i>

            </div>

            <h2
                id="wishlist-empty-title"
                class="${trimClassList(TITLE_CLASS)}">

                ${EMPTY_TITLE_TEXT}

            </h2>

            <p
                class="${trimClassList(DESCRIPTION_CLASS)}">

                ${EMPTY_DESCRIPTION_TEXT}

            </p>

            <a
                href="${CONTINUE_SHOPPING_URL}"
                class="${trimClassList(BUTTON_CLASS)}">
                ${CONTINUE_SHOPPING_LABEL}

            </a>
        </section>

    `;

}