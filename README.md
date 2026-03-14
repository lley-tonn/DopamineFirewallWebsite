# Dopamine Firewall — Marketing Website

A modern, premium marketing website for **Dopamine Firewall**, a mobile app that helps users reset their dopamine system, regain focus, and overcome digital addictions.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Framer Motion**

## Design

- Minimal, calm, premium, neuroscience-inspired
- Dark-first color system with custom palette
- Dopamine Creature mascot in Hero, Solution, and Final CTA
- Sticky navbar with blur, section animations, floating particles

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── DopamineCreature.tsx   # Mascot + logo icon
    ├── FloatingParticles.tsx  # Hero background particles
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── ProblemSection.tsx
    ├── SolutionSection.tsx
    ├── ProductPreview.tsx
    ├── ScienceSection.tsx
    ├── FeatureGrid.tsx
    ├── TestimonialsSection.tsx
    ├── PricingSection.tsx
    ├── FinalCTA.tsx
    └── Footer.tsx
```

## Sections

1. **Navbar** — Sticky, blur, logo, Features / Science / Insights / Pricing / Download, “Get the App” CTA  
2. **Hero** — Headline, subheadline, CTAs, mascot, particles  
3. **Problem** — “Modern Apps Are Hijacking Your Brain” + 4 problem cards  
4. **Solution** — “Rewire Your Dopamine System” + 3 feature cards  
5. **Product Preview** — iPhone mockup + screen labels  
6. **Science** — “Built on Dopamine Science” + recovery diagram  
7. **Feature Grid** — 6 features with line icons  
8. **Testimonials** — User quotes  
9. **Pricing** — Free, Pro ($9.99/mo), Annual ($59/yr, Best Value)  
10. **Final CTA** — “Take Back Control” + iOS/Android buttons  
11. **Footer** — Product, Company, Legal, social links  
