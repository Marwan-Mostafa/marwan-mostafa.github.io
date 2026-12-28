import { BlogList } from "./BlogList.js";
import { BlogPost } from "./BlogPost.js";
import { Sidebar } from "./Sidebar.js";

const LAYOUT_CLASS = `
grid
grid-cols-1
lg:grid-cols-[minmax(0,1fr)_380px]
gap-14
lg:gap-20
items-start
`;

const CONTENT_CLASS = `
min-w-0
`;

const SIDEBAR_CLASS = `
w-full
`;

export function BlogLayout({

    posts = [],
    post = null,
    search = "",

    categories = [],

    recentPosts = [],

} = {}) {

    return `

        <section
            class="${LAYOUT_CLASS}"
            aria-label="Blog Content">

            <div
                class="${CONTENT_CLASS}">

                ${post ? BlogPost(post) : BlogList(posts)}

            </div>

            <div
                class="${SIDEBAR_CLASS}">

                ${Sidebar({

        categories,

        recentPosts,
        search,

    })}

            </div>

        </section>

    `;

}