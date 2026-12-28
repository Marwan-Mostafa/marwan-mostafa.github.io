import { open, page } from "./helpers/browser.js";
import { test } from "node:test";
import assert from "node:assert/strict";

import { products } from "../data/products.js";
import { getShopData } from "../services/shopService.js";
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
    const query = "?category=bedroom&q=bed&sort=price&show=32&view=list&page=2";

    shopAt(query);
    writeStateToUrl();

    assert.equal(page.location.search, query);
});
