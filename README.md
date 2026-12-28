<div align="center">

# Furniro

A furniture store front end built with HTML, Tailwind CSS and vanilla JavaScript. No framework and no build step.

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
- [Author](#author)

## Features

**Shop**
- Search by name, category or tag, and filter by room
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
- An order confirmation, with past orders listed in the account page

**On every page**
- Layouts for phone, tablet and desktop
- Live cart and wishlist counters
- Keyboard support in the menu and cart drawer, and support for reduced motion

## Screenshots

| Shop | Product |
| --- | --- |
| ![Shop page filtered by living room](docs/screenshots/shop.jpg) | ![Product page](docs/screenshots/product.jpg) |

| Comparison |
| --- |
| ![Two products compared side by side](docs/screenshots/comparison.jpg) |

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

Open `http://localhost:3000`. You need an internet connection, because Tailwind CSS, Font Awesome and the fonts load from a CDN.

## Project structure

```text
.
├── index.html      Redirects to the home page
├── pages/          One folder per page: its HTML and its entry script
├── components/     Functions that return HTML
├── modules/        Behaviour: menu, cart drawer, gallery, comparison
├── handlers/       Click handling for product cards
├── services/       Shop search, filter, sort and paging
├── state/          Cart, wishlist, comparison, orders and shop state
├── data/           Products, categories and inspiration slides
├── utils/          Small helpers: prices, escaping, validation
├── styles/         Shared CSS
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
| Shop filters | `state/shopState.js` | The page URL |

Billing details are never saved.

## Known limits

- The catalogue has 8 designs, repeated to make 100 products.
- The profile is sample data, and there is no sign-in.
- The contact and newsletter forms check the input but do not send it.
- The images total about 49 MB, so the first visit is slow on a weak connection.
- Tailwind CSS runs in the browser, which suits development more than production.

## Roadmap

- [ ] Compress the images and convert them to WebP
- [ ] Build Tailwind CSS ahead of time
- [ ] Add automated tests for cart, checkout and shop filters
- [ ] Add a product API, sign-in and real payments

## Author

**Marwan Mostafa**

Mechanical Engineering Student · Aspiring Software Engineer · Frontend Developer

[GitHub](https://github.com/Marwan-Mostafa)
