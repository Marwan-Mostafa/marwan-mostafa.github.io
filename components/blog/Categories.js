const WRAPPER_CLASS = `
flex
flex-col
gap-9
`;

const TITLE_CLASS = `
text-[24px]
font-medium
text-ink-strong
`;

const LIST_CLASS = `
flex
flex-col
gap-6
`;

const ITEM_CLASS = `
flex
items-center
justify-between
text-[16px]
leading-none
`;

const NAME_CLASS = `
py-2
text-ink
transition-colors
duration-300
hover:text-brand
`;

const COUNT_CLASS = `
text-muted
`;

function CategoryItem(category) {

    return `

        <li
            class="${ITEM_CLASS}">

            <a
                href="?category=${encodeURIComponent(category.name)}"
                class="${NAME_CLASS}"
                aria-label="${category.name} category">

                ${category.name}

            </a>

            <span
                class="${COUNT_CLASS}">

                ${category.count}

            </span>

        </li>

    `;

}

export function Categories(categories = []) {

    return `

        <section
            aria-labelledby="blog-categories-title"
            class="${WRAPPER_CLASS}">

            <h2
                id="blog-categories-title"
                class="${TITLE_CLASS}">

                Categories

            </h2>

            <ul
                class="${LIST_CLASS}">

                ${categories
            .map(CategoryItem)
            .join("")}

            </ul>

        </section>

    `;

}