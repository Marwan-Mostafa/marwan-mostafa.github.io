const BLOG_POSTS = [

    {
        id: 1,

        title: "Going all-in with millennial design",

        slug: "going-all-in-with-millennial-design",

        author: "Admin",

        date: "14 Oct 2022",

        category: "Wood",

        image: "/assets/images/blog-1.webp",

        excerpt:
            "Younger homes mix old and new. Start with one solid wooden piece, keep the colours calm, and let a single bold item stand out in each room.",

        featured: true,
    },

    {
        id: 2,

        title: "Exploring new ways of decorating",

        slug: "exploring-new-ways-of-decorating",

        author: "Admin",

        date: "14 Oct 2022",

        category: "Handmade",

        image: "/assets/images/blog-2.webp",

        excerpt:
            "You do not need new furniture to change a room. Move the seating towards the light, layer two textiles, and give every shelf some empty space.",

        featured: false,
    },

    {
        id: 3,
        title: "Handmade pieces that took time to make",
        slug: "handmade-pieces-that-took-time-to-make",
        author: "Admin",
        date: "14 Oct 2022",
        category: "Wood",
        image: "/assets/images/blog-3.webp",
        excerpt:
            "A handmade chair takes days, not minutes. Here is what to look for in the joints, the finish and the grain before you choose one.",

        featured: false,
    },

];

export function getBlogPosts() {

    return structuredClone(BLOG_POSTS);

}