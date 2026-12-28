import {
    addCompareId,
    getCompareIds,
    removeCompareId,
    replaceCompareId,
} from "../../state/compareState.js";

export function setupComparisonSelector({ rerender }) {
    document.querySelectorAll("[data-slot]").forEach((select) => {
        select.addEventListener("change", () => {
            const slot = Number(select.dataset.slot);
            const newProductId = Number(select.value);
            const currentProductId = getCompareIds()[slot];

            if (!newProductId || currentProductId === newProductId) return;

            if (currentProductId === undefined) {
                addCompareId(newProductId);
            } else {
                replaceCompareId(currentProductId, newProductId);
            }

            rerender();
            document.querySelector(`[data-slot="${slot}"]`)?.focus();
        });
    });

    document.querySelectorAll("[data-remove-compare]").forEach((button) => {
        button.addEventListener("click", () => {
            removeCompareId(Number(button.dataset.removeCompare));
            rerender();
        });
    });
}
