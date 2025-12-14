# LightWeb Smart - Professional Web Development Agency Website

## Overview
A modern, conversion-focused website for LightWeb Smart, a professional website design and development service targeting small and medium businesses. The website features a brown monochrome color scheme with high-contrast CTAs, smooth animations, and professional typography.

## Current State
- **Status**: Complete with Phase 2 features
- **Framework**: React + TypeScript + Vite + Express
- **Styling**: Tailwind CSS with custom brown monochrome color scheme
- **Routing**: Wouter for client-side routing

## Project Structure
```
client/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   ├── Navigation.tsx   # Sticky header with mobile menu
│   │   ├── Footer.tsx       # Site footer with links
│   │   ├── WhatsAppButton.tsx # Floating WhatsApp button
│   │   ├── ChatWidget.tsx   # Live chat/contact widget
│   │   └── LiveChat.tsx     # Tawk.to integration (optional)
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Homepage with all sections
│   │   ├── About.tsx        # About page
│   │   ├── Services.tsx     # Services listing
│   │   ├── Pricing.tsx      # Pricing plans
│   │   ├── FAQ.tsx          # FAQ with accordion
│   │   ├── Contact.tsx      # Contact form
│   │   ├── Blog.tsx         # Blog listing page
│   │   ├── BlogPost.tsx     # Individual blog post
│   │   ├── Portfolio.tsx    # Case studies/portfolio gallery
│   │   ├── Brochure.tsx     # Downloadable service brochure
│   │   └── not-found.tsx    # 404 page
│   └── App.tsx              # Main app with routing
server/
├── routes.ts                # API endpoints
├── storage.ts               # In-memory storage
└── index.ts                 # Server entry point
shared/
└── schema.ts                # Database schemas and types
```

## Key Features
1. **Homepage**: Hero section, trust bar, services overview, testimonials, pricing preview, CTA
2. **About Page**: Mission, values, process timeline, achievements
3. **Services Page**: 8 detailed service offerings with features
4. **Pricing Page**: 3-tier pricing (Starter $499, Business $999, Premium $1,999)
5. **FAQ Page**: Categorized questions with accordion UI
6. **Contact Page**: Form with validation, WhatsApp integration, business hours
7. **Blog Section**: SEO-optimized articles with categories and related posts
8. **Portfolio/Case Studies**: Project showcases with results and testimonials
9. **Chat Widget**: Quick contact options (WhatsApp, phone, email)
10. **Downloadable Brochure**: Print-ready service overview PDF

## API Endpoints
- `POST /api/contact` - Submit contact form (validates with Zod)
- `GET /api/contacts` - Retrieve all contact submissions

## Design System
- **Primary Color**: Brown (HSL 25)
- **Typography**: DM Sans (headings), Inter (body)
- **Animations**: Fade-in, fade-in-up, scale-in
- **Layout**: Max-width 7xl container, generous padding

## Running the Project
The app runs with `npm run dev` which starts both the Express backend and Vite frontend on port 5000.

## User Preferences
- Brown monochrome color scheme
- Professional, trustworthy, sales-driven tone
- Minimalist layout with strong spacing
- Smooth animations (not distracting)
- High-contrast CTAs

## Recent Changes
- Initial MVP build (November 2025)
- All 6 pages implemented
- Contact form with backend validation
- Mobile-responsive navigation
- WhatsApp integration button
- Added Blog section with 6 SEO articles (November 2025)
- Added Portfolio/Case Studies page with 6 projects (November 2025)
- Added Chat Widget for quick contact (November 2025)
- Added Downloadable Brochure page (November 2025)

## Notes
- SendGrid email integration configured (December 2025) - contact form submissions are sent to mondaytosin13@gmail.com
- Live chat (Tawk.to) component ready for integration when API keys are provided
- SENDGRID_API_KEY secret is stored and used for email notifications
- CONTACT_EMAIL environment variable set to receive contact form submissions
