import { addCompareId, MAX_COMPARE } from "../../state/compareState.js";
import { showToast } from "../../components/Toast.js";

export const COMPARISON_PATH = "/pages/comparison/comparison.html";

export function goToComparison() {
    window.location.href = COMPARISON_PATH;
}

const COMPARISON_LINK = { label: "View comparison", href: COMPARISON_PATH };

/**
 * Adds a product to the comparison and always tells the shopper what happened.
 * `openWhenAdded` opens the comparison page after the first product too.
 */
export function compareProduct(product, { openWhenAdded = false } = {}) {
    const { status } = addCompareId(product.id);

    if (status === "ready") {
        goToComparison();
        return;
    }

    if (openWhenAdded && (status === "added" || status === "exists")) {
        goToComparison();
        return;
    }

    if (status === "added") {
        showToast({
            title: "Added to comparison",
            message: `Choose one more product to compare with ${product.name}.`,
            action: COMPARISON_LINK,
        });
        return;
    }

    if (status === "exists") {
        showToast({
            type: "warning",
            title: "Already in your comparison",
            message: `${product.name} is already selected.`,
            action: COMPARISON_LINK,
        });
        return;
    }

    if (status === "full") {
        showToast({
            type: "warning",
            title: "Comparison is full",
            message: `You can compare ${MAX_COMPARE} products. Remove one to add ${product.name}.`,
            action: COMPARISON_LINK,
            duration: 6000,
        });
    }
}
