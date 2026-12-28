import { ComparisonPromo } from "./ComparisonPromo.js";
import { ComparisonCards } from "./ComparisonCards.js";

export function ComparisonSection(products = []) {

  return `
    <section
      class="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] gap-8">

      ${ComparisonPromo()}
      ${ComparisonCards(products)}

    </section>
  `;
}