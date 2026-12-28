import { state } from "../state/shopState.js";
import { getActiveFilters, renderFilterChips } from "./FilterChips.js";
import { renderFilterPanel } from "./FilterPanel.js";

const byId = (id) => document.getElementById(id);
const colorBoxes = () => [...byId("filterPanel").querySelectorAll('[name="color"]')];

function syncChips() {
    const count = getActiveFilters(state).length;

    byId("filterChips").innerHTML = renderFilterChips(state);
    byId("filterChips").classList.toggle("hidden", count === 0);
    byId("filterChips").classList.toggle("flex", count > 0);
    byId("filterCount").textContent = count ? `(${count})` : "";
}

/** Makes the controls show the current state, for example after pressing Back. */
export function syncFilters() {
    byId("shopSearch").value = state.search;
    byId("categoryFilter").value = state.category;
    byId("priceFilter").value = state.price;
    byId("ratingFilter").value = String(state.rating);
    byId("saleFilter").checked = state.onSale;
    byId("sortItems").value = state.sortBy;
    byId("showItems").value = state.perPage === Infinity ? "all" : String(state.perPage);

    colorBoxes().forEach((box) => {
        box.checked = state.colors.includes(box.value);
    });

    byId("gridView").setAttribute("aria-pressed", String(state.viewMode === "grid"));
    byId("listView").setAttribute("aria-pressed", String(state.viewMode === "list"));

    syncChips();
}

export function setFilterPanelOpen(open) {
    byId("filterPanel").classList.toggle("hidden", !open);
    byId("filterBtn").setAttribute("aria-expanded", String(open));
}

/** Calls `onChange` with only the part of the state that changed. */
export function setupFilters({ onChange, onClear }) {
    byId("filterPanel").innerHTML = renderFilterPanel();

    byId("filterBtn").addEventListener("click", () => {
        const open = byId("filterBtn").getAttribute("aria-expanded") !== "true";

        setFilterPanelOpen(open);

        if (open) byId("shopSearch").focus();
    });

    byId("filterPanel").addEventListener("submit", (event) => event.preventDefault());

    byId("shopSearch").addEventListener("input", ({ target }) =>
        onChange({ search: target.value.trim() })
    );

    byId("filterPanel").addEventListener("change", ({ target }) => {
        if (target.name === "color") {
            onChange({ colors: colorBoxes().filter((box) => box.checked).map((box) => box.value) });
        }
    });

    byId("categoryFilter").addEventListener("change", ({ target }) =>
        onChange({ category: target.value })
    );

    byId("priceFilter").addEventListener("change", ({ target }) =>
        onChange({ price: target.value })
    );

    byId("ratingFilter").addEventListener("change", ({ target }) =>
        onChange({ rating: Number(target.value) })
    );

    byId("saleFilter").addEventListener("change", ({ target }) =>
        onChange({ onSale: target.checked })
    );

    byId("sortItems").addEventListener("change", ({ target }) =>
        onChange({ sortBy: target.value })
    );

    byId("showItems").addEventListener("change", ({ target }) =>
        onChange({ perPage: target.value === "all" ? Infinity : Number(target.value) })
    );

    byId("filterChips").addEventListener("click", ({ target }) => {
        const chip = target.closest("[data-chip]");

        if (!chip) return;

        const index = Number(chip.dataset.chip);

        onChange(getActiveFilters(state)[index].off);

        // The clicked chip is gone, so the focus moves to a neighbour.
        const chips = byId("filterChips").querySelectorAll("button");
        (chips[index] ?? chips[index - 1] ?? byId("filterBtn")).focus();
    });

    byId("gridView").addEventListener("click", () => onChange({ viewMode: "grid" }));
    byId("listView").addEventListener("click", () => onChange({ viewMode: "list" }));
    byId("clearFilters").addEventListener("click", onClear);
}
