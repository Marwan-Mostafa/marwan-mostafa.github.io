export const DEFAULT_SECTION = "overview";

export const SECTIONS = Object.freeze([
    { id: "overview", label: "Overview", icon: "fa-solid fa-house" },
    { id: "orders", label: "Orders", icon: "fa-solid fa-box" },
    { id: "wishlist", label: "Wishlist", icon: "fa-regular fa-heart" },
    { id: "profile", label: "Profile", icon: "fa-regular fa-user" },
]);

/** The page URL is the only place the open section is kept. */
export function getSectionFromUrl(search = window.location.search) {
    const requested = new URLSearchParams(search).get("section")?.trim().toLowerCase();

    return SECTIONS.some(({ id }) => id === requested) ? requested : DEFAULT_SECTION;
}

export function getSectionUrl(section) {
    const path = "/pages/account/account.html";

    return section === DEFAULT_SECTION ? path : `${path}?section=${section}`;
}
