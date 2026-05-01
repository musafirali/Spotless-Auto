# Spotless Auto — Kochi, Kerala

A bold red & black, cinematic auto detailing website with 8 pages, heavy scroll animations, and WhatsApp booking handoff.

## Brand & visual system

- **Palette:** jet black (`#0A0A0A`), carbon (`#141414`), racing red (`#E10600`), crimson glow (`#FF1F1F`), bone white (`#F5F5F5`), steel grey (`#9CA3AF`).
- **Typography:** display headings in a heavy condensed sans (Bebas Neue / Anton vibe), body in Inter. Italicized accent lines for speed feel.
- **Texture:** subtle carbon-fiber pattern, diagonal red slashes, chrome gradient bars, grain overlay on hero sections.
- **Motion language:** fast easing curves, diagonal slide-ins, red underline sweeps, speedometer-style counters.

## Cinematic animation toolkit

- Hero: looping car-wash video/parallax with a red light sweep across a black car silhouette.
- Scroll-triggered reveals on every section (fade + slide + scale) using Intersection Observer.
- Magnetic cursor on CTAs; buttons tilt on hover with red glow.
- Marquee strip of car-brand names scrolling infinitely.
- Animated stat counters (cars detailed, years, 5-star reviews).
- Page transitions: red curtain wipe between routes.
- Before/after image slider with draggable handle on Gallery.
- Floating 3D-style car illustration that rotates on scroll (CSS transforms).
- Sticky section pinning on Services (each service slides in horizontally).
- Animated SVG droplets, foam, and shine streaks.

## The 8 pages

1. **Home** — hero with tagline "Kochi's Most Obsessed Detailers", animated stats, featured services grid, before/after teaser, testimonial marquee, WhatsApp CTA.
2. **Services** — Exterior Detailing, Interior Deep Clean, Ceramic Coating, Paint Correction, Engine Bay, Headlight Restoration, Bike Detailing. Each as a pinned scroll panel with icon, description, duration, starting price.
3. **Pricing & Packages** — Express Shine, Signature Detail, Showroom Treatment, Ceramic Pro tiers. Animated price reveals, feature checklist, "Most Popular" highlight, add-ons.
4. **Gallery** — masonry grid of vehicle shots + interactive before/after sliders. Filter chips (Sedan / SUV / Luxury / Bike). Lightbox on click.
5. **About** — brand story set in Kochi, founders, the studio in Kakkanad, equipment we use, eco-friendly water reclaim. Timeline with animated milestones.
6. **Testimonials** — full-page carousel of customer quotes with car photo, star ratings, Google review badge, video testimonial placeholders.
7. **Blog/Tips** — detailing tips for Kerala's monsoon, salt-air protection for coastal Kochi cars, ceramic coating myths, interior care. Card grid with hover lift; article detail view for one sample post.
8. **Contact & Booking** — studio address (Kochi), Google Maps embed, hours, phone, Instagram. Booking form (name, phone, vehicle, service, preferred date/time) that opens WhatsApp with a pre-filled message to the Spotless Auto number.

## Global elements

- Sticky transparent → solid-on-scroll navbar with red underline indicator on active link.
- Floating WhatsApp bubble bottom-right on every page.
- Footer: quick links, services, Kochi address, social icons, hours, newsletter input (visual only).
- Mobile: hamburger drawer with slide-in animation, all sections fully responsive.

## Booking flow

Form submit builds a message like: `Hi Spotless Auto! I'd like to book [Service] for my [Vehicle] on [Date] at [Time]. Name: [Name]` and opens `https://wa.me/<number>?text=...` in a new tab. Placeholder Kochi number used until you provide the real one.

## Technical notes

- React Router with all 8 routes; shared `<Layout>` wrapping navbar + footer + page-transition wrapper.
- Tailwind design tokens added to `index.css` and `tailwind.config.ts` (red/black palette, carbon texture, custom keyframes: `red-sweep`, `curtain-wipe`, `marquee`, `tilt`, `drip`, `count-up`, `slide-in-diagonal`).
- Reusable components: `Reveal`, `Counter`, `BeforeAfterSlider`, `MarqueeStrip`, `MagneticButton`, `WhatsAppFAB`, `PageTransition`, `ServiceCard`, `PricingCard`, `TestimonialCard`.
- Stock car/detailing imagery via Unsplash placeholders; easy to swap for real studio photos later.
- No backend — fully static; bookings handed off to WhatsApp.

## What I'll need from you later (not blocking)

- Real WhatsApp number, studio address, Instagram handle, and any real photos. I'll wire placeholders now and you can swap them in.