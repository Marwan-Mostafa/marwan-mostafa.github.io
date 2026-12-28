const KEY = "furniro_searches";
const MAX_SEARCHES = 5;

export function getRecentSearches() {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));

        return Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
    } catch {
        return [];
    }
}

/** Newest first, each search once. Search still works when the browser blocks storage. */
export function rememberSearch(search) {
    const text = search.trim();

    if (!text) return;

    const others = getRecentSearches().filter((item) => item.toLowerCase() !== text.toLowerCase());

    try {
        localStorage.setItem(KEY, JSON.stringify([text, ...others].slice(0, MAX_SEARCHES)));
    } catch (error) {
        console.warn("[searchHistory] Could not save the search.", error);
    }
}

export function clearRecentSearches() {
    localStorage.removeItem(KEY);
}
