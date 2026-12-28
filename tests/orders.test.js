import { storage } from "./helpers/browser.js";
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";

import { createOrder, getOrders } from "../state/orderState.js";

const order = { items: [{ id: 1 }], subtotal: 100, tax: 10, total: 110, paymentMethod: "cod" };

beforeEach(() => storage.clear());

test("a new order is saved first in the list", () => {
    const first = createOrder(order);
    const second = createOrder(order);

    assert.deepEqual(getOrders().map(({ number }) => number), [second.number, first.number]);
    assert.equal(getOrders()[0].total, 110);
});

test("billing details are never saved", () => {
    createOrder({ ...order, phone: "0100000000", street: "1 Nile St" });

    assert.doesNotMatch(storage.getItem("furniro_orders"), /0100000000|Nile/);
});

test("damaged saved data counts as no orders", () => {
    storage.setItem("furniro_orders", "{not json");

    assert.deepEqual(getOrders(), []);
});
