export function renderEmptyState() {
    return `
        <section class="flex w-full flex-col items-center py-24 text-center">
            <h2 class="text-3xl font-bold text-gray-800">No products found</h2>
            <p class="mt-3 text-gray-600">Try another word or room.</p>
            <button type="button" data-clear-filters
                class="mt-8 min-h-12 cursor-pointer rounded-[15px] border border-[#3A3A3A] px-8 font-medium
                       transition-colors hover:border-[#B88E2F] hover:bg-[#B88E2F] hover:text-white">
                Clear filters
            </button>
        </section>
    `;
}
