import {
    getSearchUrl,
    renderSearchDialog,
    renderSearchResults,
    renderSearchStart,
} from "../../components/SearchDialog.js";
import { products } from "../../data/products.js";
import { getSuggestions, matchesSearch } from "../../services/shopService.js";
import { clearRecentSearches, getRecentSearches, rememberSearch } from "../../state/searchHistory.js";

const byId = (id) => document.getElementById(id);
const getOptions = () => [...byId("search-body").querySelectorAll('[role="option"]')];

/** The focus stays in the search box; the arrow keys only move the highlight. */
function highlight(index) {
    const options = getOptions();

    options.forEach((option, position) =>
        option.setAttribute("aria-selected", String(position === index))
    );

    const active = options[index];

    if (active) {
        byId("search-input").setAttribute("aria-activedescendant", active.id);
        active.scrollIntoView({ block: "nearest" });
    } else {
        byId("search-input").removeAttribute("aria-activedescendant");
    }
}

const getHighlighted = () =>
    getOptions().findIndex((option) => option.getAttribute("aria-selected") === "true");

function render() {
    const search = byId("search-input").value.trim();
    const suggestions = getSuggestions(products, search);
    const total = search ? products.filter((product) => matchesSearch(product, search)).length : 0;

    byId("search-body").innerHTML = search
        ? renderSearchResults(suggestions, search, total)
        : renderSearchStart(getRecentSearches());

    byId("search-input").setAttribute("aria-expanded", String(suggestions.length > 0));
    byId("search-input").removeAttribute("aria-activedescendant");
    byId("search-status").textContent = search
        ? `${total} ${total === 1 ? "result" : "results"}`
        : "";
}

function handleKeydown(event) {
    const { length } = getOptions();

    if (!length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;

    event.preventDefault();

    const current = getHighlighted();
    const next = event.key === "ArrowDown" ? current + 1 : (current < 0 ? length : current) - 1;

    highlight((next + length) % length);
}

function submit(event) {
    event.preventDefault();

    const search = byId("search-input").value.trim();
    const highlighted = getOptions()[getHighlighted()];

    if (!search) return;

    rememberSearch(search);
    window.location.href = highlighted?.href ?? getSearchUrl(search);
}

function handleClick(event) {
    const dialog = byId("search-dialog");

    // The dialog itself is only hit when the click is on the backdrop.
    if (event.target === dialog || event.target.closest("[data-close-search]")) {
        dialog.close();
        return;
    }

    const recent = event.target.closest("[data-search]");

    if (recent) {
        byId("search-input").value = recent.dataset.search;
        byId("search-input").focus();
        render();
        return;
    }

    if (event.target.closest("[data-clear-searches]")) {
        clearRecentSearches();
        render();
        byId("search-input").focus();
        return;
    }

    if (event.target.closest('[role="option"]')) rememberSearch(byId("search-input").value);
}

function create() {
    document.body.insertAdjacentHTML("beforeend", renderSearchDialog());

    const dialog = byId("search-dialog");

    dialog.addEventListener("click", handleClick);
    dialog.addEventListener("close", () => document.body.classList.remove("overflow-hidden"));
    byId("search-form").addEventListener("submit", submit);
    byId("search-input").addEventListener("input", render);
    byId("search-input").addEventListener("keydown", handleKeydown);

    return dialog;
}

export function openSearchDialog() {
    const dialog = byId("search-dialog") ?? create();

    if (dialog.open) return;

    byId("search-input").value = "";
    render();
    document.body.classList.add("overflow-hidden");
    dialog.showModal();
    byId("search-input").focus();
}
