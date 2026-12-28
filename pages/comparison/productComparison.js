import { products } from "../../data/products.js";

import { renderNavbar } from "../../components/Navbar.js";
import { renderFooter } from "../../components/Footer.js";
import { renderFeaturesSection } from "../../components/FeaturesSection.js";
import { initPageShell } from "../../modules/shell/pageShell.js";
import { ComparisonSection } from "../../components/comparison/ComparisonSection.js";
import { ComparisonTable } from "../../components/comparison/ComparisonTable.js";

import { getCompareIds } from "../../state/compareState.js";

import { setupComparisonSelector } from "../../modules/comparison/selector.js";
import { setupComparisonAddToCart } from "../../modules/comparison/addToCart.js";

const navbarRoot = document.getElementById("navbar-root");
const footerRoot = document.getElementById("footer-root");
const featuresRoot = document.getElementById("featuresSection");

const comparisonSectionRoot =
    document.getElementById("comparison-section");

const comparisonTableRoot =
    document.getElementById("comparison-table");


function renderLayout() {
    navbarRoot.innerHTML = renderNavbar("shop");

    footerRoot.innerHTML = renderFooter();

    featuresRoot.innerHTML = renderFeaturesSection();

    initPageShell();
}


function loadComparedProducts() {
    const compareIds = getCompareIds();

    return compareIds
        .map((id) => products.find((product) => product.id === id))
        .filter(Boolean);
}


function renderEmptyState() {
    comparisonSectionRoot.innerHTML = `
    <section class="py-24 text-center">

      <h2 class="text-3xl font-semibold">
        No products selected
      </h2>

      <p class="mt-3 text-[#666666]">
        Add products from the Shop page to compare them.
      </p>

      <a href="/pages/shop/shop.html"
        class="mt-8 inline-flex rounded-[15px] border border-[#3A3A3A] px-8 py-4 font-medium transition-colors
               hover:border-[#B88E2F] hover:bg-[#B88E2F] hover:text-white">
        Go to shop
      </a>

    </section>
  `;

    comparisonTableRoot.innerHTML = "";
}


function renderPage() {
    const comparedProducts = loadComparedProducts();

    if (!comparedProducts.length) {
        renderEmptyState();
        return;
    }

    comparisonSectionRoot.innerHTML =
        ComparisonSection(comparedProducts);

    comparisonTableRoot.innerHTML =
        ComparisonTable(comparedProducts);

    setupComparisonAddToCart();

    setupComparisonSelector({
        rerender: renderPage,
    });
}


function bootstrap() {
    renderLayout();

    renderPage();
}

bootstrap();