# Nitro Energy Drink

A responsive landing website for the Nitro energy drink brand, built with Next.js, Tailwind CSS, GSAP and Three.js.

## Features

- **3D hero slider**: five can flavours loaded from `.glb` models, with a spin animation when the flavour changes
- **GSAP animations**: page entrance, text reveal, menu fade and can drop effects
- **Responsive layout**: separate views for mobile or portrait tablet, and landscape desktop
- **Active navigation**: the current page is highlighted in the header
- **Shop page**: product showcase with names and prices
- **About page**: brand story visual
- **Custom 404 page**: shown for any route that does not exist

## Tech Stack

| Tool | Used for |
|---|---|
| Next.js (App Router) | Framework and routing |
| React | UI components |
| Tailwind CSS v4 | Styling |
| GSAP and `@gsap/react` | Animations |
| Three.js and React Three Fiber | 3D can models |
| React Icons | Social and arrow icons |

## Getting Started

### Requirements

- Node.js 20.9 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## Pages

| Route | Page | Status |
|---|---|---|
| `/` | Home | Done |
| `/shop` | Shop | Done |
| `/about` | About | Done |
| `/gallery` | Gallery | Coming soon |
| `/contact` | Contact | Coming soon |

## Project Structure

```
app/
├── layout.js
├── page.js
├── not-found.js
├── globals.css
├── about/page.js
└── shop/page.js
components/
├── header/        Header, Menu, NavLink
├── homePage/      HeroSection, HeroBottom, Can3D
├── aboutPage/     AboutSection, AboutImage, AboutCan, AboutLine
├── shopPage/      ShopSection, CanCard
└── notFound/      NotFoundSection
public/
├── images/        Can and player images
├── models/        3D can models (.glb)
└── logo/          logo.svg
```

## Responsive Breakpoint

A custom `wide` variant in `globals.css` controls the desktop layout:

```css
@custom-variant wide (@media (min-width: 768px) and (orientation: landscape));
```

Screens at least 768px wide **and** in landscape get the desktop view. Everything else gets the mobile view.

## Customisation

| What | Where |
|---|---|
| Hero flavours (colour, text, model) | `flavours` in `HeroSection.jsx` |
| Shop products and prices | `products` in `ShopSection.jsx` |
| Menu links | `navLinks` in `Menu.jsx` |