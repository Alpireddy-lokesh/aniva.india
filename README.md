# Aniva.India - Premium Indian Ethnic Wear

A modern, elegant e-commerce showcase website for Aniva.India, featuring premium sarees and ethnic dresses.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (Animations)
- Fully Responsive Design

## Features

- 🎨 Premium, luxury brand design
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations with Framer Motion
- 🛍️ Product showcase with filtering and sorting
- 💬 WhatsApp integration for customer inquiries
- 📧 Newsletter subscription section
- ⭐ Customer testimonials
- 🎯 SEO optimized

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
anivaa-india/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── shop/
│   │   └── page.tsx        # Shop/product listing
│   ├── product/[id]/
│   │   └── page.tsx        # Product details
│   ├── about/
│   │   └── page.tsx        # About page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── CategorySection.tsx
│   ├── Testimonials.tsx
│   ├── Newsletter.tsx
│   └── WhatsAppButton.tsx
├── data/
│   └── products.ts         # Product data
└── public/
    └── aniva.india_logo.png
```

## Pages

- **Home** (`/`) - Hero, categories, featured products, testimonials
- **Shop** (`/shop`) - Product listing with filters and sorting
- **Product Details** (`/product/[id]`) - Detailed product view
- **About** (`/about`) - Brand story and values
- **Contact** (`/contact`) - Contact information and form

## Customization

### Update Products
Edit `data/products.ts` to modify product information.

### Change Colors
Update Tailwind config in `tailwind.config.ts`.

### Replace Images
- Logo: Place in `public/aniva.india_logo.png`
- Products: Update image URLs in `data/products.ts`

## Notes

This is a **static showcase website** (no backend/database). It can be easily converted to a dynamic e-commerce site by:
- Adding a backend (Node.js, Django, etc.)
- Integrating a payment gateway
- Adding user authentication
- Implementing a shopping cart

## License

© 2025 Aniva.India. All rights reserved.
