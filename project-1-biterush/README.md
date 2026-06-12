# 🍔 BiteRush — Fast Food Website

A responsive fast food restaurant website built with pure HTML, CSS, and JavaScript as part of my frontend development internship at **DecodeLabs**.

---

## 🌐 Live Preview

> Coming soon / hosted via GitHub Pages

---

## ✨ Features

- **Sticky navbar** with smooth scroll navigation and active red border accent
- **Mobile hamburger menu** that slides in on screens under 768px
- **Animated hero section** with large display font, tagline, CTA buttons, and stats (50+ items, 10K+ customers, 30min delivery)
- **Offers ticker** — a scrolling marquee strip with live deal prices
- **About section** with two-column grid, image with red border frame effect, and feature points
- **Dynamic menu** — 16 items across 5 categories (Burgers, Fries, Wraps, Shakes, Deals), rendered via JavaScript and filterable with tab buttons
- **Cart system** — add items with the `+` button, get a toast notification, view order in a modal with live total calculation and remove support
- **Contact form** with validation, success message, and 4 info cards (location, phone, email, hours)
- **Footer** with quick links, menu links, and branding
- **Scroll-to-top button** that appears after scrolling 400px
- **Fade-in animations** on scroll using IntersectionObserver

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — Grid, Flexbox, Custom Properties (CSS variables), clip-path, animations
- **Vanilla JavaScript** — DOM manipulation, event delegation, IntersectionObserver

> No frameworks. No libraries. No build tools.

---

## 📁 Project Structure

```
biterush/
├── assets/
│   └── images/          # All food images (AI-generated)
│       ├── about-hero.jpg
│       ├── burger-classic.jpg
│       ├── burger-spicy.jpg
│       ├── burger-bbq.jpg
│       ├── burger-chicken.jpg
│       ├── fries-classic.jpg
│       ├── fries-cheese.png
│       ├── fries-masala.png
│       ├── wrap-chicken.png
│       ├── wrap-bbq-beef.png
│       ├── wrap-veggie.png
│       ├── shake-chocolate.png
│       ├── shake-strawberry.png
│       ├── shake-oreo.png
│       ├── combo-rush.png
│       └── family-pack.png
├── html/
│   └── index.html       # Main HTML file
├── scripts/
│   ├── menu.js          # Menu data array + dynamic card rendering + filter logic
│   └── main.js          # Navbar, cart system, form, scroll, fade animations
├── styles/
│   ├── style.css        # Main styles + CSS variables
│   └── responsive.css   # Breakpoints: 400px, 768px, 1024px
└── README.md
```

---

## 📐 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `max-width: 400px` | Compact menu tabs, reduced spacing |
| `max-width: 767px` | Single column, hamburger menu active |
| `min-width: 768px` | Two-column grids (about, contact, footer) |
| `min-width: 1024px` | Three-column footer grid |

---

## 🎨 Design Tokens

| Variable | Value |
|---|---|
| `--red` | `#e8170e` |
| `--black` | `#111111` |
| `--grey` | `#1e1e1e` |
| `--font-display` | Bebas Neue |
| `--font-body` | Montserrat |

---

## 🙏 Acknowledgements

Built during my **Full Stack Development Internship** at [DecodeLabs].  
Food images generated using **Ideogram.ai** and **ChatGPT**.