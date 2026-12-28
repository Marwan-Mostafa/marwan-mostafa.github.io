/** Loads the search only when it is first used, so it does not slow down any page. */
async function openSearch() {
    const { openSearchDialog } = await import("./searchDialog.js");

    openSearchDialog();
}

export function initSearch() {
    document.getElementById("search-trigger")?.addEventListener("click", openSearch);

    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.code === "KeyK") {
            event.preventDefault();
            openSearch();
        }
    });
}
