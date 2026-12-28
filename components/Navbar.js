import { isArabic } from "../state/languageState.js";

const NAV_LINKS = Object.freeze([
  { id: "home", label: "Home", href: "../../pages/home/home.html" },
  { id: "shop", label: "Shop", href: "../../pages/shop/shop.html" },
  { id: "blog", label: "Blogs", href: "../../pages/blog/blog.html" },
  { id: "contact", label: "Contact", href: "../../pages/contact/contact.html" },
]);

const ICON_LINKS = Object.freeze([
  {
    id: "account",
    label: "Account",
    icon: "fa-solid fa-user",
    href: "../../pages/account/account.html",
    itemClass: "hidden sm:block",
  },
  {
    id: "search",
    label: "Search",
    title: "Search (Ctrl K)",
    icon: "fa-solid fa-magnifying-glass",
    action: true,
  },
  {
    id: "wishlist",
    label: "Wishlist",
    icon: "fa-regular fa-heart",
    href: "../../pages/wishlist/wishlist.html",
    badgeId: "wishlist-count",
  },
  {
    id: "cart",
    label: "Cart",
    icon: "fa-solid fa-cart-shopping",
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

function trimClassList(classList) {
  return classList
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
}

const TRANSITION_CLASS = `
transition-all
duration-300
ease-in-out
motion-reduce:transition-none
`;

const FOCUS_RING_CLASS = `
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-brand
focus-visible:ring-offset-2
`;

const activeTextClass = (isActive) =>
  isActive
    ? "text-brand"
    : "text-ink hover:text-brand";

const navLinkClass = (isActive) => `
relative
group
inline-flex
items-center
text-[16px]
font-medium
capitalize
select-none
${TRANSITION_CLASS}
${FOCUS_RING_CLASS}
focus-visible:rounded-md
${activeTextClass(isActive)}
`;

const iconLinkClasses = `
relative
flex
items-center
justify-center
size-10
rounded-full
text-[18px]
hover:bg-subtle
hover:text-brand
hover:scale-105
active:scale-95
select-none
${TRANSITION_CLASS}
${FOCUS_RING_CLASS}
`;

const MENU_BUTTON_CLASS = `flex min-h-12 cursor-pointer items-center justify-center gap-3
  rounded-xl border border-line-strong font-medium text-ink`;

function renderBadge(badgeId) {
  if (!badgeId) return "";

  return `
    <span
      id="${badgeId}"
      class="${trimClassList(`
        absolute
        -top-1
        -end-1
        hidden
        min-w-5
        h-5
        px-1
        items-center
        justify-center
        rounded-full
        bg-red-500
        text-[10px]
        font-semibold
        leading-none
        text-white
        shadow-sm
      `)}"
    >
      0
    </span>
  `;
}

function renderIconLink(
  {
    id,
    label,
    icon,
    href = "#",
    action,
    badgeId,
    title = label,
    itemClass = "",
  },
  activePage
) {
  const isActive = id === activePage;

  const stateClass = isActive
    ? "text-brand bg-subtle"
    : "";

  const linkClass = trimClassList(`
    ${iconLinkClasses}
    ${stateClass}
  `);

  const content = action
    ? `
      <button
        type="button"
        id="${id}-trigger"
        aria-label="${label}"
        aria-haspopup="dialog"
        title="${title}"
        class="${linkClass} cursor-pointer"
      >
        <i
          class="${icon}"
          aria-hidden="true"
        ></i>

        ${renderBadge(badgeId)}
      </button>
    `
    : `
      <a
        href="${href}"
        aria-label="${label}"
        title="${label}"
        ${isActive ? 'aria-current="page"' : ""}
        class="${linkClass}"
      >
        <i
          class="${icon}"
          aria-hidden="true"
        ></i>

        ${renderBadge(badgeId)}
      </a>
    `;

  return `
    <li class="${itemClass}">
      ${content}
    </li>
  `;
}

function renderThemeToggle(className, label = "") {
  return `
    <button type="button" data-theme-toggle aria-label="Dark mode" title="Dark mode" class="${className}">
      <i class="fa-solid fa-moon dark:hidden!" aria-hidden="true"></i>
      <i class="fa-solid fa-sun hidden! dark:inline-block!" aria-hidden="true"></i>
      ${label}
    </button>
  `;
}

/** Each language is written in its own words, so it is never translated. */
function renderLanguageToggle(className, short = false) {
  const next = isArabic()
    ? { lang: "en", name: "English", short: "EN" }
    : { lang: "ar", name: "العربية", short: "ع" };

  return `
    <button type="button" data-language-toggle translate="no" lang="${next.lang}"
      ${short ? `aria-label="${next.name}" title="${next.name}"` : ""} class="${className}">
      ${short ? next.short : `<i class="fa-solid fa-globe" aria-hidden="true"></i> ${next.name}`}
    </button>
  `;
}

export function renderNavbar(activePage = "home") {
  function renderDesktopLinkItem({ id, label, href }) {

    const isActive = id === activePage;

    return `
      <li>

        <a
          href="${href}"
          class="${trimClassList(navLinkClass(isActive))}"
          ${isActive ? 'aria-current="page"' : ""}
        >

          ${label}

          <span
            aria-hidden="true"
            class="${trimClassList(`
              absolute
              start-0
              bottom-0
              h-0.5
              w-full
              origin-left
              rtl:origin-right
              bg-current
              transform
              ${TRANSITION_CLASS}
              motion-reduce:transform-none
              ${isActive
        ? "scale-x-100"
        : "scale-x-0 group-hover:scale-x-100"
      }
            `)}"
          ></span>

        </a>

      </li>
    `;
  }


  function renderMobileLinkItem({ id, label, href }) {

    const isActive = id === activePage;

    return `
      <li>

        <a
          href="${href}"

          class="${trimClassList(`
            block
            py-4
            text-lg
            font-medium
            capitalize
            rounded-md
            select-none
            ${TRANSITION_CLASS}
            ${FOCUS_RING_CLASS}
            ${activeTextClass(isActive)}
            ${isActive
        ? "bg-subtle"
        : "hover:bg-subtle"
      }
          `)}"

          ${isActive ? 'aria-current="page"' : ""}
        >

          ${label}

        </a>

      </li>
    `;
  }

  return `    <header
      class="
        sticky
        top-0
        z-50
        w-full
        h-[72px]
        lg:h-[100px]
        border-b
        border-line
        bg-surface/95
        backdrop-blur-md
        supports-[backdrop-filter]:bg-surface/80
      "
    >
      <div
        class="
          mx-auto
          flex
          h-full
          w-full
          max-w-[1286px]
          items-center
          justify-between
          px-4
          sm:px-5
          lg:px-8
        "
      >

        <!-- Logo -->
        <a
          href="../../pages/home/home.html"
          aria-label="Furniro Home"
          class="
            flex
            items-center
            gap-1
            min-[360px]:gap-2
            select-none
            transition-transform
            duration-300
            hover:scale-[1.02]
          "
        >
          <img
            src="../../assets/images/logo.svg"
            alt="Furniro Logo"
            width="34"
            height="34"
            class="size-7 min-[360px]:size-[34px]"
            loading="eager"
            decoding="async"
          />

          <span
            class="
              text-xl
              min-[360px]:text-2xl
              sm:text-[32px]
              font-bold
              tracking-tight
            "
          >
            Furniro
          </span>

        </a>

        <!-- Desktop Navigation -->

        <nav aria-label="Main navigation">
          <ul class="hidden items-center
              gap-12 lg:flex">
            ${NAV_LINKS.map(renderDesktopLinkItem).join("")}
          </ul>
        </nav>

        <!-- Right Actions -->

        <div
          class="
            flex
            items-center
            gap-1
            md:gap-5">

          <ul class="flex
              items-center
              gap-0
              sm:gap-2
              md:gap-4">
            ${ICON_LINKS.map(item => renderIconLink(item, activePage)).join("")}
          </ul>

          ${renderLanguageToggle(trimClassList(`${iconLinkClasses} hidden cursor-pointer font-semibold lg:flex`), true)}
          ${renderThemeToggle(trimClassList(`${iconLinkClasses} hidden cursor-pointer lg:flex`))}

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="mobile-menu-panel"
            class="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              transition-all
              duration-300
              hover:bg-subtle
              hover:text-brand
              active:scale-95
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-brand
              lg:hidden">
            <i class="fa-solid fa-bars"
              aria-hidden="true"></i>
          </button>

        </div>

      </div>

      <!-- Mobile Menu -->

      <div
        id="mobile-menu-panel"
        inert
        class="
          absolute
          inset-x-0
          top-full
          z-40
          h-[calc(100dvh-72px)]
          bg-surface
          transition-opacity
          inert:invisible
          inert:opacity-0
          duration-300
          ease-out
          motion-reduce:transition-none
          lg:hidden
        "
      >

        <nav
          aria-label="Mobile navigation"
          class="
            h-full
            overflow-y-auto
            px-6
            py-6
          "
        >

          <ul
            class="
              divide-y
              divide-line
            "
          >
            ${[...NAV_LINKS, ACCOUNT_LINK].map(renderMobileLinkItem).join("")}
          </ul>

          <div class="mt-6 grid grid-cols-2 gap-3">
            ${renderLanguageToggle(MENU_BUTTON_CLASS)}
            ${renderThemeToggle(MENU_BUTTON_CLASS, "Dark mode")}
          </div>

        </nav>

      </div>

    </header>

  `;
}