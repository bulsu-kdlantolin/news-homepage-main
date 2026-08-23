# Frontend Mentor - News homepage solution

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Open and close the mobile navigation drawer with keyboard and assistive technology support

### Links

- Solution URL: [https://www.frontendmentor.io/solutions/responsive-news-homepage-with-css-grid-and-accessible-navigation-drawer-7pL1](https://www.frontendmentor.io/solutions/responsive-news-homepage-with-css-grid-and-accessible-navigation-drawer-7pL1)
- Live Site URL: [https://bulsu-kdlantolin.github.io/news-homepage/](https://bulsu-kdlantolin.github.io/news-homepage/)

## My process

### Built with

- Semantic HTML5 markup (`<header>`, `<main>`, `<section>`, `<aside>`, `<article>`, `<picture>`)
- CSS custom properties (Variables)
- CSS Grid (Desktop 3-column asymmetric layout)
- Flexbox
- Mobile-first responsive workflow
- Vanilla JavaScript (Accessible mobile drawer, overlay toggle, `Escape` key handling, focus shifting)

### What I learned

In this project, I focused on crafting a responsive CSS Grid system that shifts from a single-column flow on mobile to an asymmetric multi-column layout on desktop, as well as creating an accessible mobile navigation drawer.

Using `<picture>` with responsive `<source>` media queries allowed serving the desktop and mobile hero imagery cleanly without layout shifting:

```html
<picture class="hero-image">
  <source media="(min-width: 48em)" srcset="./assets/images/image-web-3-desktop.jpg">
  <img src="./assets/images/image-web-3-mobile.jpg" alt="Abstract colorful geometric 3D shapes representing Web 3.0">
</picture>
```
```css
@media (min-width: 48em) {
  .main-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4.5rem 1.875rem;
  }

  .hero-section {
    grid-column: 1 / 3;
  }

  .new-section {
    grid-column: 3 / 4;
  }

  .top-articles-section {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.875rem;
  }
}
```
```js
function openMenu() {
  navMenu.classList.add("show");
  navOverlay.classList.add("show");
  menuOpenBtn.setAttribute("aria-expanded", "true");
  menuCloseBtn.focus();
}

function closeMenu() {
  navMenu.classList.remove("show");
  navOverlay.classList.remove("show");
  menuOpenBtn.setAttribute("aria-expanded", "false");
  menuOpenBtn.focus();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("show")) {
    closeMenu();
  }
});
```
### Continued development
In future multi-column landing pages, I plan to implement a full focus-trap utility for mobile slide-out drawers to guarantee keyboard users cannot tab outside the drawer when it is open.

## AI Collaboration
Tools Used: Gemini

Usage Strategy: Assisted in refining CSS Grid column alignments, auditing HTML landmark roles (<article>, <aside>), and structuring keyboard focus management for the mobile navigation drawer.

## Author
Frontend Mentor - @bulsu-kdlantolin
