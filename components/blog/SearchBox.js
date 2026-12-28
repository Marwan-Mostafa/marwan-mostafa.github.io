import { escapeHtml } from "../../utils/escapeHtml.js";

const WRAPPER_CLASS = `
relative
`;

const INPUT_CLASS = `
w-full
h-[58px]
pl-6
pr-16
rounded-[10px]
border
border-line
bg-surface
text-[15px]
text-ink
placeholder:text-faint
outline-none
transition-all
duration-300

focus:border-brand
focus:ring-4
focus:ring-brand/10
`;

const BUTTON_CLASS = `
absolute
top-1/2
right-2
size-11
cursor-pointer
-translate-y-1/2

text-[18px]
text-ink

transition-colors
duration-300

hover:text-brand
`;

export function SearchBox(search = "") {

    return `

        <form
            id="blog-search-form"
            role="search"
            autocomplete="off">

            <div class="${WRAPPER_CLASS}">

                <label
                    for="blog-search"
                    class="sr-only">

                    Search blog

                </label>

                <input
                    id="blog-search"
                    name="search"
                    type="search"
                    value="${escapeHtml(search)}"
                    placeholder="Search..."
                    class="${INPUT_CLASS}">

                <button
                    type="submit"
                    aria-label="Search"
                    class="${BUTTON_CLASS}">

                    <i class="fa-solid fa-magnifying-glass"></i>

                </button>

            </div>

        </form>

    `;

}