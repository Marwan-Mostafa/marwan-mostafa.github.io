export function renderEmptyState() {
    return `
        <section class="flex w-full flex-col items-center py-24 text-center">
            <h2 class="text-3xl font-bold text-ink">No products found</h2>
            <p class="mt-3 text-muted">Try another word or room.</p>
            <button type="button" data-clear-filters
                class="mt-8 min-h-12 cursor-pointer rounded-[15px] border border-ink px-8 font-medium
                       transition-colors hover:border-brand hover:bg-brand-fill hover:text-white">
                Clear filters
            </button>
        </section>
    `;
}
