import { state } from "../state/shopState.js";

export function updateToolbar({ totalProducts, currentPage }) {
    const result = document.getElementById("resultCount");

    if (!result) return;

    if (totalProducts === 0) {
        result.textContent = "No results";
        return;
    }

    const perPage = Math.min(state.perPage, totalProducts);
    const start = (currentPage - 1) * perPage + 1;
    const end = Math.min(currentPage * perPage, totalProducts);

    result.textContent = `Showing ${start}–${end} of ${totalProducts} results`;
}
