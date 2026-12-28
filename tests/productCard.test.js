import "./helpers/browser.js";
import { test } from "node:test";
import assert from "node:assert/strict";

import { renderProductCard } from "../components/ProductCard.js";
import { products } from "../data/products.js";
import { formatPrice } from "../utils/formatPrice.js";

const card = (changes) =>
    renderProductCard({ ...products[0], oldPrice: null, discount: null, isNew: false, ...changes });

test("prices use the Rp format", () => {
    assert.equal(formatPrice(2500000), "Rp 2.500.000");
    assert.equal(formatPrice(undefined), "Rp 0");
});

test("every discount matches its two prices", () => {
    for (const { discount, price, oldPrice } of products) {
        const expected = oldPrice > price ? `-${Math.round((1 - price / oldPrice) * 100)}%` : null;

        assert.equal(discount, expected);
    }
});

test("a card shows a discount, New, or no badge", () => {
    assert.match(card({ discount: "-30%" }), /bg-\[#E97171\][^>]*>\s*<bdi dir="ltr">-30%/);
    assert.match(card({ isNew: true }), /bg-\[#2EC1AC\][^>]*>\s*<bdi dir="ltr">New/);
    assert.doesNotMatch(card({}), /#E97171|#2EC1AC/);
});

test("product text is escaped", () => {
    assert.doesNotMatch(card({ name: "<img src=x onerror=alert(1)>" }), /<img src=x/);
});

test("button labels are escaped once", () => {
    assert.match(card({ name: "Oak & Ash" }), /aria-label="Share Oak &amp; Ash"/);
});
