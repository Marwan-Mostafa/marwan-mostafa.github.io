import { products } from "../../data/products.js";
import { NO_FILTERS, readStateFromUrl, state, writeStateToUrl } from "../../state/shopState.js";
import { getShopData } from "../../services/shopService.js";
import { renderProductGrid } from "../../components/ProductGrid.js";
import { renderPagination } from "../../components/Pagination.js";
import { renderEmptyState } from "../../components/EmptyState.js";
import { updateToolbar } from "../../components/ShopToolbar.js";
import {
    setFilterPanelOpen,
    setupFilters,
    syncFilters,
} from "../../components/FilterBar.js";
import { handleCardClick } from "../../modules/product/cardActions.js";

export function createShopController(container) {
    if (!container) {
        throw new Error("Shop container was not found.");
    }

    function render() {
        const { visibleProducts, totalProducts, totalPages, currentPage } =
            getShopData(products, state);

        updateToolbar({ totalProducts, currentPage });

        container.innerHTML = visibleProducts.length
            ? renderProductGrid({ products: visibleProducts, viewMode: state.viewMode }) +
              renderPagination(currentPage, totalPages)
            : renderEmptyState();
    }

    function update(changes) {
        // Changing only the layout keeps the page; anything else starts from page 1.
        const keepsPage = Object.keys(changes).every((key) => key === "viewMode");

        Object.assign(state, changes, keepsPage ? {} : { currentPage: 1 });
        writeStateToUrl();
        syncFilterButtons();
        render();
    }

    // The search box is left alone here, so typing a space is not undone.
    function syncFilterButtons() {
        const typed = document.getElementById("shopSearch").value;

        syncFilters();

        if (typed.trim() === state.search) {
            document.getElementById("shopSearch").value = typed;
        }
    }

    function clearFilters() {
        update(NO_FILTERS);
    }

    function goToPage(page) {
        if (page === state.currentPage) return;

        state.currentPage = page;
        writeStateToUrl({ newEntry: true });
        render();
        document.getElementById("shopToolbar").scrollIntoView();
        container.focus({ preventScroll: true });
    }

    function handleClick(event) {
        const pageButton = event.target.closest(".page-btn");

        if (pageButton) {
            goToPage(Number(pageButton.dataset.page));
            return;
        }

        if (event.target.closest("[data-clear-filters]")) {
            clearFilters();
            container.focus({ preventScroll: true });
            return;
        }

        handleCardClick(event, products);
    }

    function loadFromUrl() {
        readStateFromUrl();
        syncFilters();
        render();
    }

    function init() {
        setupFilters({ onChange: update, onClear: clearFilters });
        container.addEventListener("click", handleClick);
        window.addEventListener("popstate", loadFromUrl);

        loadFromUrl();
        setFilterPanelOpen(false);
    }

    return { init };
}
