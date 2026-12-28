import "./helpers/browser.js";
import { test } from "node:test";
import assert from "node:assert/strict";

import { products } from "../data/products.js";
import { ARABIC } from "../modules/i18n/arabic.js";
import { createTranslator } from "../utils/translate.js";

const translate = createTranslator(ARABIC);
const placeholders = (text) => text.match(/\{\d\}/g) ?? [];

// Arabic writes "one product" without the number, so a part may be left out but never added.
test("no translation is empty or uses a part that is not there", () => {
    const broken = Object.entries(ARABIC)
        .filter(([english, arabic]) => !arabic || placeholders(arabic).some((part) => !english.includes(part)))
        .map(([english]) => english);

    assert.deepEqual(broken, []);
});

test("names and known words are filled into a sentence", () => {
    assert.equal(translate("Add Lolito to cart"), "أضف Lolito إلى السلة");
    assert.equal(translate("Remove filter: Black"), "إزالة التصفية: أسود");
});

test("unknown text is left as it is", () => {
    assert.equal(translate("Syltherine"), "Syltherine");
});

test("every product text has a translation", () => {
    const missing = products
        .flatMap((product) => [
            product.category,
            product.description,
            product.tags.join(", "),
            ...product.colors.map(({ name }) => name),
            ...product.reviewList.map(({ comment }) => comment),
        ])
        .filter((text) => translate(text) === text);

    assert.deepEqual(missing, []);
});
