import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { BlogLayout } from "../../components/blog/BlogLayout.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { translate } from "../../utils/translate.js";
import { getBlogPosts } from "./blogData.js";

const RECENT_POSTS = 5;

function countCategories(posts) {
    const counts = new Map();

    posts.forEach(({ category }) => {
        counts.set(category, (counts.get(category) ?? 0) + 1);
    });

    return [...counts].map(([name, count]) => ({ name, count }));
}

function filterPosts(posts, { category, search }) {
    const words = search.toLowerCase();

    return posts.filter(
        (post) =>
            (!category || post.category === category) &&
            [post.title, post.excerpt, post.category]
                .flatMap((text) => [text, translate(text)])
                .join(" ")
                .toLowerCase()
                .includes(words)
    );
}

/** Search, categories and single posts all come from the URL: ?search= ?category= ?post= */
function renderBlog() {
    const params = new URLSearchParams(window.location.search);
    const search = (params.get("search") ?? "").trim();
    const posts = getBlogPosts();
    const post = posts.find(({ slug }) => slug === params.get("post"));

    if (post) document.title = `${post.title} | Furniro`;

    document.getElementById("blog-root").innerHTML = BlogLayout({
        post,
        posts: filterPosts(posts, { category: params.get("category"), search }),
        categories: countCategories(posts),
        recentPosts: posts.slice(0, RECENT_POSTS),
        search,
    });
}

document.getElementById("navbar-root").innerHTML = renderNavbar("blog");
document.getElementById("features-root").innerHTML = renderFeaturesSection();
document.getElementById("footer-root").innerHTML = renderFooter();

initPageShell();
renderBlog();
