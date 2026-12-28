<div align="center">

# Furniro

A furniture store front end built with HTML, Tailwind CSS and vanilla JavaScript. No framework. The compiled CSS is in the repository, so the site runs without a build step.

[![Live demo](https://img.shields.io/badge/Live_demo-B88E2F?style=for-the-badge)](https://marwan-mostafa.github.io/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

<img src="docs/screenshots/home.jpg" alt="Furniro home page" width="100%">

</div>

Furniro covers the whole shopping journey: browse, compare, add to cart, check out and see the order in your account. It is a demo store. There is no server, no payment is taken, and all data stays in the visitor's browser.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Known limits](#known-limits)
- [Roadmap](#roadmap)
- [License](#license)
- [Author](#author)

## Features

**Shop**
- Quick search on every page (Ctrl+K), with photos, prices, recent searches and full keyboard support
- Filter by room, price, colour, rating and sale. Each active filter has a chip that removes it
- Sort by price, name or newest, with grid and list views
- Filters and page number are kept in the URL, so refresh, Back and shared links work

**Product**
- Size, colour and quantity, limited to the stock available
- Specifications, reviews and related products
- Side-by-side comparison of two products

**Cart and checkout**
- Each size and colour is its own line in the cart
- Subtotal, tax and total are the same in the cart, at checkout and on the order
- The billing form accepts names in any alphabet and shows errors next to each field
- An order confirmation page

**Account**
- An overview of orders, saved products and the cart
- Past orders with their products, totals and payment method, and a button to order again
- Wishlist items can be removed or added to the cart
- A name, country and city that stay in the browser. Email, phone and street address are never saved

**On every page**
- Light and dark themes. The choice is remembered and applied before the page is drawn
- English and Arabic, with a right-to-left layout and search that understands Arabic words
- Layouts for phone, tablet and desktop
- Live cart and wishlist counters
- Keyboard support in the menu and cart drawer, and support for reduced motion

## Screenshots

| Shop | Product |
| --- | --- |
| ![Shop page filtered by living room](docs/screenshots/shop.jpg) | ![Product page](docs/screenshots/product.jpg) |

| Comparison | Account |
| --- | --- |
| ![Two products compared side by side](docs/screenshots/comparison.jpg) | ![Account overview with the latest order](docs/screenshots/account.jpg) |

| Arabic | Dark theme |
| --- | --- |
| ![Account page in Arabic, laid out right to left](docs/screenshots/arabic.jpg) | ![Shop page in the dark theme, in Arabic](docs/screenshots/dark.jpg) |

## Run it locally

The site uses ES modules and paths that start at the site root, so it needs a local server. Opening `index.html` directly from disk does not work.

```bash
git clone https://github.com/Marwan-Mostafa/marwan-mostafa.github.io.git
cd marwan-mostafa.github.io
```

Then start any static server **from the project folder**. For example, with Node.js:

```bash
npx serve
```

or with Python:

```bash
python -m http.server 3000
```

Open `http://localhost:3000`. You need an internet connection, because Font Awesome and the fonts load from a CDN.

### Change the styles

`styles/tailwind.css` is generated, so do not edit it by hand. After you use a new Tailwind class in the HTML or JavaScript, rebuild it with [Node.js](https://nodejs.org) 20 or later:

```bash
npm install
npm run build:css
```

`npm run watch:css` rebuilds on every save. Run `npm run build:css` once more before you commit, because a check on GitHub fails when the committed file does not match the source.

Write class names in full. Tailwind reads the files as text, so it cannot find a name that is put together at run time, such as `bg-${color}`.

## Tests

The tests cover the cart, orders, account, shop filters and product cards. They need Node.js 22 or later, and nothing to install.

```bash
npm test
```

A check on GitHub runs them on every pull request.

## Project structure

```text
.
├── index.html      Redirects to the home page
├── pages/          One folder per page: its HTML and its entry script
├── components/     Functions that return HTML
├── modules/        Behaviour: menu, cart drawer, gallery, comparison
├── handlers/       Click handling for product cards
├── services/       Shop search, filter, sort and paging
├── state/          Cart, wishlist, comparison, orders, profile and shop state
├── data/           Products, categories and inspiration slides
├── utils/          Small helpers: prices, escaping, validation
├── styles/         Shared CSS and the compiled Tailwind CSS
├── tests/          Automated tests
├── assets/         Images and icons
└── docs/           README screenshots
```

## How it works

```mermaid
flowchart LR
    A[pages] -->|render| B[components]
    A -->|start| C[modules]
    C -->|update| D[state]
    D <-->|save and load| E[(localStorage)]
    D -->|notify| A
```

1. A page script renders its components into the HTML.
2. `modules/shell/pageShell.js` starts what every page shares: the menu, the counters and the newsletter form.
3. A click calls a function in `state/`, which saves the change and notifies its subscribers.
4. The subscribers redraw the parts of the page that changed.

| Data | Module | Storage key |
| --- | --- | --- |
| Cart | `state/cartState.js` | `furniro_cart` |
| Wishlist | `state/wishlistState.js` | `wishlistItems` |
| Comparison | `state/compareState.js` | `compareIds` |
| Orders | `state/orderState.js` | `furniro_orders` |
| Profile | `state/profileState.js` | `furniro_profile` |
| Shop filters | `state/shopState.js` | The page URL |
| Recent searches | `state/searchHistory.js` | `furniro_searches` |
| Theme | `state/themeState.js` | `furniro_theme` |
| Language | `state/languageState.js` | `furniro_language` |

Billing details are never saved.

## Known limits

- The catalogue has 8 designs, repeated to make 100 products.
- There is no sign-in, so the account belongs to the browser.
- The contact and newsletter forms check the input but do not send it.
- Tailwind CSS runs in the browser, which suits development more than production.

## Roadmap

- [ ] Build Tailwind CSS ahead of time
- [ ] Add a product API, sign-in and real payments

## License

Released under the [MIT License](LICENSE).

## Author

**Marwan Mostafa**

Mechanical Engineering Student · Aspiring Software Engineer · Frontend Developer

[GitHub](https://github.com/Marwan-Mostafa)
