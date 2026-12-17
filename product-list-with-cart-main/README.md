# Frontend Mentor - Product list with cart solution

This is a solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmrAA2VdTracker). Built with vanilla HTML, CSS, and JavaScript, it features a responsive dessert catalog, real-time shopping cart synchronization, and a two-step order confirmation modal.

## Table of contents

- [Overview](#overview)
  - [Features](#features)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Author](#author)

## Overview

### Features

Users can:

- Browse a responsive 9-item dessert grid that adapts from 3 columns on desktop, to 2 columns on tablet (`≤ 1024px`), to 1 column on mobile (`≤ 600px`).
- Add items to the cart and increment or decrement quantities directly on each product card, with active red border highlights.
- View real-time updates in the **Your Cart** sidebar, including total item count, line subtotals, and the overall order total.
- Remove individual items from the cart sidebar and automatically reset the matching product card.
- Review their order in an **Order Confirmed** modal complete with square item thumbnails (reusing each card's desktop image) and scroll-locking on the background page.
- Dismiss the modal via the `×` button, clicking outside the card, or pressing `Escape` to keep editing—or finalize the order to log the receipt in the console and reset the entire store.

### Screenshot

<!-- Replace the path below with a screenshot of your finished project -->
![Product List with Cart Preview](./preview.jpg)

### Links

- Solution URL: [Add your GitHub repository URL here](https://github.com/your-username/product-list-with-cart)
- Live Site URL: [Add your live demo URL here](https://your-username.github.io/product-list-with-cart)

## My process

### Built with

- Semantic HTML5 markup
- CSS3 (CSS Grid, Flexbox, responsive `@media` queries)
- Vanilla JavaScript (ES6+, DOM manipulation, array methods)
- Google Fonts ([Red Hat Text](https://fonts.google.com/specimen/Red+Hat+Text))

### What I learned

- **Single Source of Truth (`let cart = []`):** Using one global `cart` array to drive both the right-hand cart sidebar (`updateCart()`) and the confirmation modal keeps prices, quantities, and UI states completely in sync.
- **Reassignment vs. Mutation (`let` vs. `const`):** Declared `cart` with `let` so removing items (`cart = cart.filter(...)`) and resetting after checkout (`cart = []`) stay concise and readable without throwing reassignment errors.
- **Event Bubbling Control:** Used `e.stopPropagation()` on the `+` and `-` controls inside the active button so quantity clicks do not re-trigger the parent button's click listener.
- **CSS Cascade & Modal Positioning:** Placed `.hidden { display: none; }` at the very bottom of `style.css` so it cleanly overrides `display: flex` on `.modal-overView` and `.cart-empty`, and used `position: fixed` plus a `body.modal-open` scroll lock to center the popup cleanly on desktop and anchor it as a bottom sheet on mobile.

### Project structure

```text
product-list-with-cart/
├── assets/
│   └── images/
│       ├── favicon-32x32.png
│       ├── icon-*.svg
│       ├── illustration-empty-cart.svg
│       └── image-*-desktop.jpg
├── .gitignore
├── index.html
├── README.md
├── script.js
└── style.css