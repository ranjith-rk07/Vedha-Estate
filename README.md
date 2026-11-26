# Vedha — Premium Real Estate Website

A modern, responsive, luxury real estate website crafted from Figma Make AI designs. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Overview & Brand Identity

**Vedha** is a bespoke Chennai real estate development and architecture firm creating culturally rooted, environmentally responsive residences that honor South Indian heritage while pioneering modern tropical living.

- **Location**: Poes Garden, Chennai, Tamil Nadu
- **Flagship Developments**: East Coast Road (ECR), Adyar, Kotturpuram, Anna Nagar, OMR
- **Philosophy**: Contextual, climate-responsive architecture (natural stone, teakwood, Athangudi tiles, courtyard microclimates)

---

## 🏗️ Implemented Sections

| Section # | Section Name | Description & Key Features |
|---|---|---|
| **00** | **Logo Intro Animation** | 2.2-second cinematic dark screen with scaling brand logo, tagline reveal, loading progress bar, session memory, and skip button. |
| **01** | **Hero Section** | 3-slide architectural carousel with smooth right-to-left transitions, transparent sticky navbar, independent text motion, slide indicators (`01 / 03`), and floating property search bar. |
| **02** | **Selected Projects** | Horizontal showcase carousel with 5 Chennai developments, smooth scroll arrows, hover zooms, and project metadata. |
| **03** | **Find Your Space in Chennai** | Filterable property grid with category pills (*All*, *Villas*, *Apartments*, *Commercial*, *Plots*), wishlist heart toggle, and animated **Property Detail Modal** with full specs, amenities, and RERA number. |
| **04** | **From Plan to Handover** | Two-column layout featuring the Vedha Architectural Studio model card on the left and a 6-step animated expanding/collapsing accordion on the right. |
| **05** | **Promotional Banner** | High-impact 6K visual banner (*"Grounded in Chennai."*) with key statistics (15+ Years, 45+ Projects, 98.5% Satisfaction, 100% RERA compliance) and consultation CTA. |
| **06** | **Why Choose Us** | 5-column principle cards with custom icons highlighting climate-conscious design, absolute transparency, curated natural materials, legal purity, and capital appreciation. |
| **07** | **Client Testimonials** | Authentic homeowner stories carousel with quotation styling, 5-star rating icons, homeowner profiles, and previous/next navigation. |
| **08** | **Contact & Inquiry** | Direct studio contact details (Poes Garden, phone, email) alongside a responsive inquiry form with real-time validation and animated submission success state. |
| **09** | **Footer** | Premium dark visual treatment (`#101114`), full property links, company links, TNRERA registration (`TN/Agent/0149/2023`), social media links, and smooth back-to-top scroll. |

---

## 🎬 Animation System

- **Logo Intro**: Fullscreen `#101114` overlay with spring scale, delayed tagline, progress bar, and 0.8s ease-out exit transition.
- **Hero Carousel**: Right-to-left horizontal motion (`x: 100% -> 0% -> -100%`) with spring physics, subtle zoom, and independently animated text.
- **Scroll-Based Text Reveal**: Reusable `MotionReveal` component translating elements upwards (`y: 30px -> 0px`, `opacity: 0 -> 1`, ease `[0.22, 1, 0.36, 1]`) as sections enter viewport.
- **Interactive Modals & Accordions**: Fluid height animations (`height: auto`) and spring-scaled dialog overlays.

---

## 📁 Project Structure

```
├── public/
│   └── images/
│       ├── banner/           # 6K Grounded in Chennai banner
│       ├── hero/             # 4K Hero carousel slides (1, 2, 3)
│       ├── logo/             # High-res Dark and Light brand logos
│       ├── process/          # Architectural studio model & drawings
│       ├── projects/         # Selected project showcase images (1-5)
│       └── properties/       # Property explorer images (6 developments)
├── src/
│   ├── app/
│   │   ├── globals.css       # Tailwind & custom scrollbar styles
│   │   ├── layout.tsx        # SEO metadata, OpenGraph & viewport config
│   │   └── page.tsx          # Single-page layout coordinating all sections
│   ├── components/
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroCarousel.tsx
│   │   ├── LogoIntro.tsx
│   │   ├── MotionReveal.tsx
│   │   ├── Navbar.tsx
│   │   ├── PromotionalBanner.tsx
│   │   ├── PropertyExplorer.tsx
│   │   ├── PropertyModal.tsx
│   │   ├── SelectedProjects.tsx
│   │   ├── ServicesAccordion.tsx
│   │   ├── Testimonials.tsx
│   │   └── WhyChooseUs.tsx
│   ├── data/
│   │   ├── heroSlides.ts
│   │   ├── principles.ts
│   │   ├── process.ts
│   │   ├── projects.ts
│   │   ├── properties.ts
│   │   └── testimonials.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
└── package.json
```

---

## 🚀 Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the site.

3. **Production Build**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🚢 Vercel Deployment

This project is 100% standard Next.js (App Router) and is ready for one-click deployment on Vercel:
1. Push repository to GitHub.
2. Import project into Vercel.
3. Framework Preset: **Next.js**.
4. Build Command: `next build` (default).
5. Output Directory: `.next` (default).
