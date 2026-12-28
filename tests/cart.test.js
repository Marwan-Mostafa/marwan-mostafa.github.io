import "./helpers/browser.js";
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";

import { products } from "../data/products.js";
import { getStockLeft } from "../modules/cart/stock.js";
import {
    addToCart,
    clearCart,
    getCart,
    getItemCount,
    getSubtotal,
    getTax,
    getTotal,
    removeFromCart,
    updateQuantity,
} from "../state/cartState.js";

const [chair] = products;
const line = (size, quantity = 1) => ({ ...chair, size, color: "#000000", quantity });

beforeEach(() => clearCart());

test("the same size and colour share one line", () => {
    addToCart(line("XS"));
    addToCart(line("XS", 2));

    assert.equal(getCart().length, 1);
    assert.equal(getItemCount(), 3);
});

test("each size is its own line", () => {
    addToCart(line("XS"));
    addToCart(line("L"));

    updateQuantity(line("L"), 3);
    assert.deepEqual(getCart().map(({ size, quantity }) => [size, quantity]), [["XS", 1], ["L", 3]]);

    removeFromCart(line("XS"));
    assert.deepEqual(getCart().map(({ size }) => size), ["L"]);
});

test("a quantity of zero removes the line", () => {
    addToCart(line("XS"));
    updateQuantity(line("XS"), 0);

    assert.equal(getCart().length, 0);
});

test("the total is the subtotal plus tax", () => {
    addToCart(line("XS", 2));

    assert.equal(getSubtotal(), chair.price * 2);
    assert.equal(getTotal(), getSubtotal() + getTax());
});

test("stock is shared by all sizes of a product", () => {
    addToCart(line("XS", 2));
    addToCart(line("L", 1));

    assert.equal(getStockLeft(chair.id), chair.quantity - 3);
});
