import { BlogMeta } from "./BlogMeta.js";

export function BlogPost(post) {
    return `
        <article class="flex flex-col gap-6">
            <a href="/pages/blog/blog.html" class="w-fit font-medium underline">
                <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                All posts
            </a>

            <img src="${post.image}" alt="" class="w-full rounded-[10px]">

            ${BlogMeta(post)}

            <h2 class="text-[32px] font-medium leading-tight text-[#3A3A3A]">${post.title}</h2>

            <p class="leading-8 text-[#666666]">${post.excerpt}</p>
        </article>
    `;
}
