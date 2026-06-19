# RemoteRecruit – Home Page

A fully responsive, production-quality implementation of the RemoteRecruit marketing home page built with React, Tailwind CSS, and Framer Motion.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework (component-based architecture) |
| Vite 5 | Build tool & dev server |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion 11 | Scroll animations, transitions, page interactions |
| Lucide React | Accessible SVG icon set |

## Project Setup

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx       # Sticky nav with mobile drawer
│   │   └── Footer.jsx       # Multi-column footer with social links
│   ├── sections/
│   │   ├── Hero.jsx         # Hero with animated dashboard mockup
│   │   ├── TrustedBy.jsx    # Infinite-scroll company logo marquee
│   │   ├── Features.jsx     # 6-card feature grid
│   │   ├── HowItWorks.jsx   # 3-step alternating layout
│   │   ├── Testimonials.jsx # 6-card testimonial grid
│   │   ├── Pricing.jsx      # 3-tier pricing with monthly/annual toggle
│   │   ├── FAQ.jsx          # Animated accordion (Common Questions)
│   │   └── CTA.jsx          # Email capture CTA banner
│   └── ui/
│       ├── AnimatedSection.jsx  # Reusable scroll animation wrapper
│       ├── Button.jsx           # Polymorphic button component
│       └── ScrollToTop.jsx      # Fixed scroll-to-top button
├── App.jsx
├── main.jsx
└── index.css
```

## Features

- Fully responsive (mobile 375px → desktop 1440px+)
- Scroll-triggered fade-up / fade-in animations with Framer Motion
- Stagger animations for card grids
- Sticky navbar with blur-on-scroll effect
- Mobile navigation drawer with smooth spring animation
- Annual/monthly pricing toggle with animated price transition
- Animated FAQ accordion with height animation
- Infinite-scroll company logo marquee
- Scroll-to-top button (appears after 400px scroll)
- CSS dashboard mockup in Hero section
- Email capture form with success state
- Lazy loading via native browser `loading="lazy"` attribute
- Keyboard accessible (focus-visible outlines, aria labels)
- Semantic HTML throughout

## Known Limitations / Notes

- Company logos in the TrustedBy marquee are text-based placeholders (actual brand SVGs not included)
- Avatar images in Testimonials use initials-based CSS avatars
- Dashboard mockup in Hero is CSS/Tailwind-built (no actual screenshots)
- All navigation links point to section anchors (no multi-page routing needed)
- Email form in CTA section shows a success state but does not submit to a real backend
