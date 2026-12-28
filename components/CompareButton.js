import { compareProduct } from "../modules/comparison/compareActions.js";

export function renderCompareButton(product) {
  const button = document.getElementById("compare-btn");

  if (!button) return;

  updateButton(button);

  button.addEventListener("click", () => {
    compareProduct(product, { openWhenAdded: true });
  });
}

function updateButton(button) {
  button.textContent = "+ Compare";

  button.classList.remove(
    "bg-surface",
    "text-ink-strong"
  );

  button.classList.add(
    "border-line-strong"
  );
}
