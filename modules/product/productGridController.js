import { products } from "../../data/products.js";
import { handleCardClick } from "./cardActions.js";

/** Makes the product cards inside a section work. */
export function initProductGrid(rootId = "products-root") {
    document
        .getElementById(rootId)
        ?.addEventListener("click", (event) => handleCardClick(event, products));
}
