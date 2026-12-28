function createButton({ label, page, active = false, disabled = false, ariaLabel }) {
    return `
        <button
            type="button"
            class="page-btn h-12 min-w-12 rounded-lg px-3 transition
                   ${active ? "bg-brand-fill-dark font-semibold text-white" : "bg-sand hover:bg-sand-hover"}
                   ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}"
            data-page="${page}"
            aria-label="${ariaLabel}"
            ${active ? 'aria-current="page"' : ""}
            ${disabled ? "disabled" : ""}>
            ${label}
        </button>
    `;
}

/** First page, last page and the neighbours of the current one, with gaps as null. */
function getPageItems(currentPage, totalPages) {
    const pages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
        .filter((page) => page >= 1 && page <= totalPages)
        .sort((a, b) => a - b);

    return pages.flatMap((page, index) =>
        index > 0 && page - pages[index - 1] > 1 ? [null, page] : [page]
    );
}

export function renderPagination(currentPage, totalPages) {
    if (totalPages <= 1) return "";

    const pages = getPageItems(currentPage, totalPages)
        .map((page) =>
            page === null
                ? `<span aria-hidden="true">…</span>`
                : createButton({
                    label: page,
                    page,
                    active: page === currentPage,
                    ariaLabel: `Page ${page}`,
                })
        )
        .join("");

    return `
        <nav class="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-4" aria-label="Pagination">
            ${createButton({
        label: "Prev",
        page: currentPage - 1,
        disabled: currentPage === 1,
        ariaLabel: "Previous page",
    })}
            ${pages}
            ${createButton({
        label: "Next",
        page: currentPage + 1,
        disabled: currentPage === totalPages,
        ariaLabel: "Next page",
    })}
        </nav>
    `;
}
