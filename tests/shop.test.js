import { open, page } from "./helpers/browser.js";
import { test } from "node:test";
import assert from "node:assert/strict";

import { getActiveFilters } from "../components/FilterChips.js";
import { products } from "../data/products.js";
import { priceRanges } from "../data/shopFilters.js";
import { getShopData, getSuggestions } from "../services/shopService.js";
import { getRecentSearches, rememberSearch } from "../state/searchHistory.js";
import { readStateFromUrl, state, writeStateToUrl } from "../state/shopState.js";

function shopAt(query) {
    open(`/pages/shop/shop.html${query}`);
    readStateFromUrl();

    return getShopData(products, state);
}

test("the shop opens on the first 16 products", () => {
    const shop = shopAt("");

    assert.equal(shop.visibleProducts.length, 16);
    assert.equal(shop.totalProducts, products.length);
});

test("the room filter only shows that room", () => {
    const { visibleProducts } = shopAt("?category=living");

    assert.ok(visibleProducts.length > 0);
    assert.ok(visibleProducts.every(({ room }) => room === "living"));
});

test("search ignores letter case and can find nothing", () => {
    assert.ok(shopAt("?q=SOFA").totalProducts > 0);
    assert.equal(shopAt("?q=spaceship").totalProducts, 0);
});

test("a page past the end shows the last page", () => {
    const shop = shopAt("?page=999");

    assert.equal(shop.currentPage, shop.totalPages);
    assert.ok(shop.visibleProducts.length > 0);
});

test("unknown values in the address fall back to the defaults", () => {
    shopAt("?category=garage&sort=magic&page=-2&show=5");

    assert.deepEqual(
        [state.category, state.sortBy, state.currentPage, state.perPage],
        ["all", "default", 1, 16]
    );
});

test("filters survive a round trip through the address", () => {
    const query = "?category=bedroom&q=bed&price=over-5m&color=Beige&rating=4.5&sale=1&sort=price&show=32&view=list&page=2";

    shopAt(query);
    writeStateToUrl();

    assert.equal(page.location.search, query);
});

test("price, colour, rating and sale filters work together", () => {
    const { visibleProducts } = shopAt("?price=1m-5m&color=Black,Gold&rating=4.5&sale=1&show=all");

    assert.ok(visibleProducts.length > 0);
    assert.ok(visibleProducts.every(({ price, rating, discount, colors }) =>
        price >= 1_000_000 && price <= 5_000_000 && rating >= 4.5 && discount &&
        colors.some(({ name }) => ["Black", "Gold"].includes(name))
    ));
});

test("the price ranges cover every product exactly once", () => {
    const counts = priceRanges.map(({ id }) => shopAt(`?price=${id}`).totalProducts);

    assert.equal(counts.reduce((sum, count) => sum + count, 0), products.length);
});

test("each active filter has a chip that turns only that filter off", () => {
    shopAt("?category=living&color=Black,Beige&sale=1");

    const chips = getActiveFilters(state);

    assert.deepEqual(chips.map(({ label }) => label), ["Living", "Black", "Beige", "On sale"]);
    assert.deepEqual(chips[1].off, { colors: ["Beige"] });
});

test("quick search lists each design once, best match first", () => {
    const names = getSuggestions(products, "p").map(({ name }) => name);

    assert.equal(new Set(names).size, names.length);
    assert.ok(names[0].startsWith("P"));
    assert.deepEqual(getSuggestions(products, "   "), []);
});

test("recent searches are newest first, without repeats", () => {
    ["sofa", "lamp", "Sofa"].forEach(rememberSearch);

    assert.deepEqual(getRecentSearches(), ["Sofa", "lamp"]);
});
