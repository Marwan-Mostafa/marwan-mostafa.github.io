import { isArabic } from "../state/languageState.js";
import { renderIcon } from "./icons.js";

const NAV_LINKS = Object.freeze([
  { id: "home", label: "Home", href: "../../pages/home/home.html" },
  { id: "shop", label: "Shop", href: "../../pages/shop/shop.html" },
  { id: "blog", label: "Blogs", href: "../../pages/blog/blog.html" },
  { id: "contact", label: "Contact", href: "../../pages/contact/contact.html" },
]);

const SHOPPING_LINKS = Object.freeze([
  {
    id: "account",
    label: "Account",
    icon: "user",
    href: "../../pages/account/account.html",
    itemClass: "hidden sm:block",
  },
  {
    id: "wishlist",
    label: "Wishlist",
    icon: "heart",
    href: "../../pages/wishlist/wishlist.html",
    badgeId: "wishlist-count",
  },
  {
    id: "cart",
    label: "Cart",
    icon: "cart",
    href: "../../pages/cart/cart.html",
    badgeId: "cart-badge",
  },
]);

/** Phones have no room for the account icon, so the menu has this link instead. */
const ACCOUNT_LINK = Object.freeze({
  id: "account",
  label: "My account",
  href: "../../pages/account/account.html",
});

const INTERACTIVE = `cursor-pointer select-none transition-colors duration-200 motion-reduce:transition-none
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand`;

/** Every action has the same 44px target, so the icons keep an even rhythm. */
const ACTION = `relative flex h-10 min-w-10 items-center justify-center rounded-full
  min-[360px]:h-11 min-[360px]:min-w-11 ${INTERACTIVE}`;

const IDLE = "text-ink hover:bg-sand hover:text-brand-dark";
const ACTIVE = "bg-sand-strong text-brand-dark";

const MENU_BUTTON = `flex min-h-12 items-center justify-center gap-3 rounded-xl border border-line-strong
  font-medium text-ink hover:bg-sand ${INTERACTIVE}`;

const currentPage = (isActive) => (isActive ? 'aria-current="page"' : "");

function renderBadge(id) {
  if (!id) return "";

  return `
    <span id="${id}"
      class="absolute end-0.5 top-0.5 hidden h-[18px] min-w-[18px] items-center justify-center rounded-full
             bg-red-600 px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-surface">
      0
    </span>
  `;
}

function renderShoppingLink({ id, label, icon, href, badgeId, itemClass = "" }, activePage) {
  const isActive = id === activePage;

  return `
    <li class="${itemClass}">
      <a href="${href}" aria-label="${label}" title="${label}" ${currentPage(isActive)}
        class="${ACTION} ${isActive ? ACTIVE : IDLE}">
        ${renderIcon(icon)}
        ${renderBadge(badgeId)}
      </a>
    </li>
  `;
}

function renderSearchButton() {
  return `
    <li>
      <button type="button" id="search-trigger" aria-label="Search" aria-haspopup="dialog" title="Search (Ctrl K)"
        class="${ACTION} ${IDLE}">
        ${renderIcon("search")}
      </button>
    </li>
  `;
}

function renderThemeToggle(className, label = "") {
  return `
    <button type="button" data-theme-toggle aria-label="Dark mode" title="Dark mode" class="${className}">
      ${renderIcon("moon", "dark:hidden")}
      ${renderIcon("sun", "hidden dark:block")}
      ${label}
    </button>
  `;
}

/** Each language is written in its own words, so it is never translated. */
function renderLanguageToggle(className, short = false) {
  const next = isArabic()
    ? { lang: "en", name: "English", short: "EN" }
    : { lang: "ar", name: "العربية", short: "عربي" };

  return `
    <button type="button" data-language-toggle translate="no" lang="${next.lang}"
      aria-label="${next.name}" title="${next.name}" class="${className}">
      ${renderIcon("globe")}
      ${short ? `<span class="hidden xl:inline">${next.short}</span>` : next.name}
    </button>
  `;
}

function renderDesktopLink({ id, label, href }, activePage) {
  const isActive = id === activePage;

  return `
    <li>
      <a href="${href}" ${currentPage(isActive)}
        class="group relative flex h-11 items-center rounded-lg px-3 font-medium xl:px-4 ${INTERACTIVE}
               ${isActive ? "text-brand-dark" : "text-ink hover:text-brand-dark"}">
        ${label}
        <span aria-hidden="true"
          class="absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300
                 motion-reduce:transition-none rtl:origin-right xl:inset-x-4
                 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}"></span>
      </a>
    </li>
  `;
}

function renderMobileLink({ id, label, href }, activePage) {
  const isActive = id === activePage;

  return `
    <li>
      <a href="${href}" ${currentPage(isActive)}
        class="flex min-h-14 items-center rounded-xl px-4 text-lg font-medium ${INTERACTIVE}
               ${isActive ? ACTIVE : IDLE}">
        ${label}
      </a>
    </li>
  `;
}

export function renderNavbar(activePage = "home") {
  return `
    <header class="sticky top-0 z-50 h-[72px] w-full border-b border-line bg-surface/95 backdrop-blur-md
                   supports-[backdrop-filter]:bg-surface/85 lg:h-[88px]">

      <!-- Equal side columns keep the links in the middle of the page. -->
      <div class="mx-auto grid h-full w-full max-w-[1286px] grid-cols-[auto_1fr] items-center gap-2 px-4
                  sm:px-5 lg:grid-cols-[1fr_auto_1fr] lg:px-8">

        <a href="../../pages/home/home.html" aria-label="Furniro Home"
          class="flex w-fit items-center gap-1.5 rounded-lg min-[360px]:gap-2 ${INTERACTIVE}">
          <img src="../../assets/images/logo.svg" alt="Furniro Logo" width="34" height="34"
            class="size-7 min-[360px]:size-[34px]" loading="eager" decoding="async">
          <span class="text-xl font-bold tracking-tight text-ink-strong min-[360px]:text-2xl sm:text-[30px]">Furniro</span>
        </a>

        <nav aria-label="Main navigation" class="hidden lg:block">
          <ul class="flex items-center">
            ${NAV_LINKS.map((link) => renderDesktopLink(link, activePage)).join("")}
          </ul>
        </nav>

        <div class="-me-2 flex items-center justify-end sm:gap-1">
          <div class="hidden items-center gap-1 lg:flex">
            ${renderLanguageToggle(`${ACTION} ${IDLE} gap-2 text-sm font-medium xl:px-3`, true)}
            ${renderThemeToggle(`${ACTION} ${IDLE}`)}
            <span aria-hidden="true" class="mx-2 h-6 w-px bg-line-strong"></span>
          </div>

          <ul class="flex items-center sm:gap-1">
            ${renderSearchButton()}
            ${SHOPPING_LINKS.map((link) => renderShoppingLink(link, activePage)).join("")}
          </ul>

          <button type="button" id="mobile-menu-toggle" aria-label="Open menu" aria-expanded="false"
            aria-controls="mobile-menu-panel" class="group ${ACTION} ${IDLE} lg:hidden">
            ${renderIcon("menu", "group-aria-expanded:hidden")}
            ${renderIcon("close", "hidden group-aria-expanded:block")}
          </button>
        </div>
      </div>

      <div id="mobile-menu-panel" inert
        class="absolute inset-x-0 top-full z-40 h-[calc(100dvh-72px)] bg-surface transition-opacity duration-300 ease-out
               inert:invisible inert:opacity-0 motion-reduce:transition-none lg:hidden">
        <nav aria-label="Mobile navigation" class="h-full overflow-y-auto px-4 py-6 sm:px-5">
          <ul class="space-y-1">
            ${[...NAV_LINKS, ACCOUNT_LINK].map((link) => renderMobileLink(link, activePage)).join("")}
          </ul>

          <div class="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-6">
            ${renderLanguageToggle(MENU_BUTTON)}
            ${renderThemeToggle(MENU_BUTTON, "Dark mode")}
          </div>
        </nav>
      </div>
    </header>
  `;
}
