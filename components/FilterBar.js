import { state } from "../state/shopState.js";

const byId = (id) => document.getElementById(id);

/** Makes the controls show the current state, for example after pressing Back. */
export function syncFilters() {
    byId("shopSearch").value = state.search;
    byId("categoryFilter").value = state.category;
    byId("sortItems").value = state.sortBy;
    byId("showItems").value = state.perPage === Infinity ? "all" : String(state.perPage);

    byId("gridView").setAttribute("aria-pressed", String(state.viewMode === "grid"));
    byId("listView").setAttribute("aria-pressed", String(state.viewMode === "list"));
}

export function setFilterPanelOpen(open) {
    byId("filterPanel").classList.toggle("hidden", !open);
    byId("filterBtn").setAttribute("aria-expanded", String(open));
}

/** Calls `onChange` with only the part of the state that changed. */
export function setupFilters({ onChange, onClear }) {
    byId("filterBtn").addEventListener("click", () => {
        const open = byId("filterBtn").getAttribute("aria-expanded") !== "true";

        setFilterPanelOpen(open);

        if (open) byId("shopSearch").focus();
    });

    byId("filterPanel").addEventListener("submit", (event) => event.preventDefault());

    byId("shopSearch").addEventListener("input", ({ target }) =>
        onChange({ search: target.value.trim() })
    );

    byId("categoryFilter").addEventListener("change", ({ target }) =>
        onChange({ category: target.value })
    );

    byId("sortItems").addEventListener("change", ({ target }) =>
        onChange({ sortBy: target.value })
    );

    byId("showItems").addEventListener("change", ({ target }) =>
        onChange({ perPage: target.value === "all" ? Infinity : Number(target.value) })
    );

    byId("gridView").addEventListener("click", () => onChange({ viewMode: "grid" }));
    byId("listView").addEventListener("click", () => onChange({ viewMode: "list" }));
    byId("clearFilters").addEventListener("click", onClear);
}
