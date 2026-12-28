import { open, storage } from "./helpers/browser.js";
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";

import { OrdersSection } from "../components/account/sections/OrdersSection.js";
import { products } from "../data/products.js";
import { reorder } from "../modules/account/reorder.js";
import { getSectionFromUrl, getSectionUrl } from "../state/accountState.js";
import { clearCart, getCart } from "../state/cartState.js";
import { getInitials, getProfile, saveProfile } from "../state/profileState.js";

const [product] = products;
const line = { id: product.id, name: product.name, price: 1, size: "L", color: "#000000", quantity: 2 };

beforeEach(() => {
    clearCart();
    storage.clear();
});

test("the URL decides which account section is open", () => {
    open(getSectionUrl("orders"));
    assert.equal(getSectionFromUrl(), "orders");

    open(getSectionUrl("overview"));
    assert.equal(getSectionFromUrl(), "overview");

    open("/pages/account/account.html?section=unknown");
    assert.equal(getSectionFromUrl(), "overview");
});

test("only the name, country and city are saved", () => {
    saveProfile({ name: "  Sara   Ali ", country: "Egypt", city: "Cairo", email: "sara@example.com", phone: "0100000000" });

    assert.deepEqual(getProfile(), { name: "Sara Ali", country: "Egypt", city: "Cairo" });
    assert.doesNotMatch(storage.getItem("furniro_profile"), /example|0100000000/);
});

test("damaged profile data counts as a guest", () => {
    storage.setItem("furniro_profile", "{not json");

    assert.deepEqual(getProfile(), { name: "", country: "", city: "" });
});

test("initials work for any alphabet", () => {
    assert.equal(getInitials("Sara Ahmed Ali"), "SA");
    assert.equal(getInitials("سارة علي"), "سع");
    assert.equal(getInitials(""), "");
});

test("ordering again keeps the size and colour and uses today's price", () => {
    assert.deepEqual(reorder({ items: [line] }), { wanted: 2, added: 2 });

    const [item] = getCart();
    assert.equal(item.size, "L");
    assert.equal(item.color, "#000000");
    assert.equal(item.price, product.price);
});

test("ordering again never goes over the stock", () => {
    const items = [{ ...line, quantity: product.quantity }, { ...line, size: "XL", quantity: 3 }, { ...line, id: 99999 }];

    assert.deepEqual(reorder({ items }), { wanted: product.quantity + 5, added: product.quantity });
});

test("an order shows its details, with names escaped", () => {
    const html = OrdersSection({
        orders: [{
            number: "FR-1",
            createdAt: "2026-12-28T10:00:00.000Z",
            items: [{ ...line, name: "<b>Chair</b>", image: "/a.webp" }],
            subtotal: 2,
            tax: 0,
            total: 2,
            paymentMethod: "cod",
        }],
    });

    assert.match(html, /Cash On Delivery/);
    assert.match(html, /Size L · Black/);
    assert.match(html, /&lt;b&gt;Chair/);
    assert.doesNotMatch(html, /<b>Chair/);
});
