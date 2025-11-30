# LightWeb Smart - Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based with modern web agency inspiration (Webflow, Awwwards-style minimalism)
**Justification**: Service-focused business requiring strong visual differentiation and conversion optimization. Brown monochrome aesthetic creates unique positioning in market.

## Core Design Principles
1. **Conversion-First**: Every section drives toward contact/hire action
2. **Professional Minimalism**: Clean, spacious layouts with purposeful elements
3. **Trust Building**: Social proof, testimonials, and credentials prominently featured
4. **Sales-Driven**: Strategic CTA placement throughout all pages

---

## Typography System

**Primary Font**: DM Sans (Google Fonts) - modern, professional sans-serif
**Secondary Font**: Inter (Google Fonts) - highly legible for body text

**Hierarchy**:
- H1 (Hero): text-6xl to text-7xl, font-bold, tracking-tight
- H2 (Section): text-4xl to text-5xl, font-bold
- H3 (Subsection): text-2xl to text-3xl, font-semibold
- H4 (Card Titles): text-xl, font-semibold
- Body: text-base to text-lg, font-normal, leading-relaxed
- Small/Caption: text-sm, font-medium

---

## Layout & Spacing System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 24
- Section padding: py-16 md:py-24
- Component gaps: gap-6 to gap-12
- Container: max-w-7xl mx-auto px-6

**Grid System**:
- Services/Features: grid-cols-1 md:grid-cols-3
- Testimonials: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Pricing: grid-cols-1 md:grid-cols-3 with central emphasis

---

## Component Library

### Navigation
- Sticky header with blur backdrop
- Logo left, navigation center/right, CTA button prominent
- Mobile: hamburger menu with slide-in panel
- WhatsApp floating button (bottom-right, fixed)

### Hero Sections
**Homepage Hero**:
- Full-width background with gradient overlay
- Large headline + tagline + dual CTAs ("Get Started" + "View Pricing")
- Trust indicators below (client count, years experience, projects completed)
- Asymmetric layout: text left, visual/stats right

**Interior Page Heroes**:
- Simplified: centered headline, breadcrumb, key stat/benefit
- Height: 40vh to 50vh

### Content Cards
- Elevated cards with subtle shadow (shadow-lg)
- Hover: transform scale-105, shadow-xl transition
- Rounded corners: rounded-xl
- Padding: p-8
- Icon/visual top, title, description, optional link

### CTAs
**Primary Buttons**:
- Large touch targets: px-8 py-4
- Bold text: font-semibold text-lg
- High contrast (specified as "high-contrast CTAs")
- Rounded: rounded-full or rounded-lg
- Hover: slight scale, enhanced shadow

**Secondary Buttons**:
- Border style with transparent background
- Same sizing as primary

### Forms
**Contact Form**:
- Single column, generous spacing (gap-6)
- Input fields: border-2, rounded-lg, px-4 py-3
- Labels: font-medium, mb-2
- Textarea: min-h-32
- Submit button: full-width on mobile, auto on desktop

### Pricing Cards
- Three-tier structure (Starter, Business, Premium)
- Center card elevated/highlighted (scale-105, border-2)
- Price large and bold: text-5xl
- Feature list with checkmarks
- CTA button at bottom of each card

### Testimonial Cards
- Client photo (rounded-full, border-4)
- Quote in italics, text-lg
- Name + company/role below
- Star rating visual

### FAQ Accordion
- Expandable sections with smooth transitions
- Question: font-semibold, text-lg
- Plus/minus icon indicator
- Answer: revealed with slide-down animation

---

## Page-Specific Layouts

### Homepage (7-8 sections)
1. Hero with background image + CTAs
2. Trust Bar (logos/stats)
3. Services Overview (3-column grid)
4. Why Choose LightWeb Smart (benefits with icons)
5. Featured Work/Results
6. Testimonials (grid)
7. Pricing Preview (simplified)
8. Final CTA section

### About Page
- Hero with founder/team photo
- Mission statement (large text block)
- Values/Process (timeline or grid)
- Team section (if applicable)
- Credentials/Certifications

### Services Page
- Hero
- Detailed service cards (6 services: Responsive Design, SEO, Fast Loading, WhatsApp Integration, E-commerce, Booking Systems)
- Process timeline (How We Work)
- Technology stack icons
- CTA section

### Pricing Page
- Hero
- Three pricing tiers (detailed comparison)
- Add-ons section
- FAQ mini-section
- Guarantee/Promise badge
- CTA section

### Contact Page
- Split layout: Form left (60%), Info right (40%)
- Multiple contact methods (email, phone, WhatsApp button)
- Business hours
- Response time expectation
- Social proof snippet

---

## Images

**Hero Images Required**:
- **Homepage**: Modern workspace/laptop showing sleek website design - blurred background with gradient overlay
- **About Page**: Professional headshot or team working collaboratively
- **Services Page**: Abstract tech/digital illustration or clean UI mockup

**Supporting Images**:
- Client logos (grayscale) for trust bar
- Portfolio thumbnails (if showcasing work)
- Testimonial client photos (circular, small)

**Image Treatment**: All hero images should have 40-60% opacity dark overlay for text legibility. Buttons on images use backdrop-blur-md background.

---

## Animations (Minimal, Strategic)

- Scroll-triggered fade-in for section entries (once)
- Smooth hover states on cards and buttons
- Accordion smooth expand/collapse
- NO parallax, NO continuous animations, NO distracting effects

---

## Accessibility & Performance

- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Lazy loading for images
- Optimized font loading
- Mobile-first responsive breakpoints

---

## Conversion Optimization Elements

- CTAs appear every 2-3 sections minimum
- Social proof throughout (client count, testimonials, ratings)
- Urgency indicators where appropriate ("Limited slots available")
- Trust badges (SSL, Fast Delivery, Money-back Guarantee)
- Clear value propositions in every section header
- WhatsApp integration prominent and accessible