# SOLIS — Hearth, Craft & Table

An editorial, scroll-choreographed restaurant web experience built with **React**, **TypeScript**, **Tailwind CSS**, **GSAP (`ScrollTrigger`)**, **Framer Motion**, and **Lenis**.

## Overview

SOLIS is designed to feel like stepping into an intimate open-hearth dining room—pairing photorealistic culinary photography, deep espresso and warm ivory editorial contrast, and purposeful scroll-driven storytelling.

### Key Sections & Features

- **Hero Section**: Multi-layer parallax composition with dining room atmosphere, warm hearth lighting, dimensional plated signature dish reveal, and primary CTAs (*Explore Our Menu* & *Reserve Your Table*).
- **The Restaurant Story & About**: Magazine-style asymmetric layout highlighting provenance, 72-hour wild levain fermentation, and whole-ingredient craft.
- **Signature Dish Experience**: Four pointer-reactive 3D-tilt signature dishes with staggered ingredient tags, plus an interactive 4-stage **Hearth Assembly** breakdown.
- **Cinematic Food Scroll Timeline**: Desktop scroll-scrubbed 5-stage narrative (*Morning Harvest* → *Beyond the Plate*) with a touch-friendly, unpinned vertical card layout on mobile and tablet.
- **The Dining Atmosphere**: Interactive 4-space gallery (*The Main Dining Room*, *The Spirits & Hearth Bar*, *The Chef's Kitchen Pass*, *The Courtyard Table*) with smooth cross-dissolve transitions.
- **Interactive Menu Experience**: Five filterable categories (*Starters*, *Main Course*, *Chef's Specials*, *Desserts*, *Beverages*) with dietary tags (`V`, `VG`, `GF`, `Signature`, `Hearth-Fired`).
- **Chef's Craft & Guest Reflections**: Editorial kitchen storytelling and clearly marked placeholder guest reflections.
- **Reservation Experience**: Client-side validated booking form with accessible error states and a transparent demo confirmation preview.
- **Contact, Location & Footer**: Address, opening hours, concierge contact links, and Google Maps integration.
- **Accessibility & Motion**: Keyboard-navigable controls, skip-to-content link, and full `prefers-reduced-motion` support.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + CSS design tokens (`src/index.css`)
- **Motion**: GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll
- **Icons**: Lucide React

## Project Structure

```text
├── index.html
├── public/
│   └── images/                  # Photorealistic food, chef, cocktail & dining room photography
└── src/
    ├── App.tsx                  # Smooth scroll orchestration & section layout
    ├── index.css                # Design tokens, typography & reduced-motion rules
    ├── data/
    │   └── restaurantData.ts    # Editable restaurant info, menu, dishes, spaces & copy
    └── components/
        ├── Navbar.tsx
        ├── HeroSection.tsx
        ├── StorySection.tsx
        ├── SignatureDishesSection.tsx
        ├── CulinaryTimelineSection.tsx
        ├── AtmosphereSection.tsx
        ├── MenuSection.tsx
        ├── ChefCraftSection.tsx
        ├── TestimonialsSection.tsx
        ├── ReservationSection.tsx
        └── ContactFooterSection.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Customising Content

All menu items, prices, dietary badges, restaurant hours, contact details, and sample guest reflections can be edited in `src/data/restaurantData.ts`.

WebPage:

<img width="1470" height="779" alt="solis_re" src="https://github.com/user-attachments/assets/11c248b2-7370-4cf4-885d-82093908935d" />
