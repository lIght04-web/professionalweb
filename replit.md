# LightWeb Smart - Professional Web Development Agency Website

## Overview
A modern, conversion-focused website for LightWeb Smart, a professional website design and development service targeting small and medium businesses. The website features a brown monochrome color scheme with high-contrast CTAs, smooth animations, and professional typography.

## Current State
- **Status**: Complete MVP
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
│   │   └── WhatsAppButton.tsx # Floating WhatsApp button
│   ├── pages/               # Page components
│   │   ├── Home.tsx         # Homepage with all sections
│   │   ├── About.tsx        # About page
│   │   ├── Services.tsx     # Services listing
│   │   ├── Pricing.tsx      # Pricing plans
│   │   ├── FAQ.tsx          # FAQ with accordion
│   │   ├── Contact.tsx      # Contact form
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
