# Orgy Demo Platform

This repository contains a **demo prototype** of a modern artist platform for King Orgasmus, built to show how the current site could evolve into a stronger merch, music, and show-driven experience.

The prototype is meant to communicate direction, not production completeness. It demonstrates how the artist website could expand into a fuller platform combining:

- Merch store
- Tour/show listings
- Music promotion
- Social media presence
- Fan engagement

The current focus is **visual impact, demo storytelling, and artist-focused features** over production hardening.

It is a bold Next.js 15 prototype with an aggressive street-culture aesthetic and a commerce foundation that supports the demo narrative.

## 🔥 Features

- **Bold Street Aesthetic**: High-contrast design with aggressive typography and smooth animations
- **Mobile-First**: Optimized for mobile devices where most customers shop
- **Blazing Fast**: Sub-2-second page loads with Next.js 15 and App Router
- **E-Commerce Ready**: Stripe payments, cart management, inventory tracking
- **Owner-Managed**: Sanity CMS for easy content updates without coding
- **SEO Optimized**: Dynamic metadata, structured data, sitemap generation

## Tech Stack

- Next.js
- TypeScript
- TailwindCSS
- Sanity CMS
- Stripe (prototype checkout flow)

### E-Commerce
- **Payments**: Stripe (Cards, Apple Pay, Google Pay, Klarna, SEPA)
- **CMS**: Sanity (Visual editor for products, content)
- **State**: Zustand (Cart management)
- **Forms**: React Hook Form + Zod validation

### Infrastructure
- **Hosting**: Vercel (Recommended)
- **Database**: Supabase (PostgreSQL)
- **Email**: Resend (Order confirmations, newsletters)
- **Analytics**: Vercel Analytics + Google Analytics 4

## 🎨 Design System

### Color Palette
```
Street Black: #0A0A0A (backgrounds)
Street White: #FAFAFA (text)
Street Red: #E31E24 (CTAs, urgency)
Street Yellow: #FFC600 (highlights, energy)
Graffiti Purple: #9333EA (brand accent)
Neon Green: #10B981 (success states)
Concrete grays: 50-900 (depth, hierarchy)
```

### Typography
- **Headings**: Bebas Neue (Bold, condensed, impactful)
- **Body**: Inter (Clean, readable, modern)

### Key Principles
- High contrast everywhere (black backgrounds, white text)
- Bold, uppercase typography
- Smooth transitions and animations
- Mobile-first responsive design
- Touch-optimized UI (44px minimum tap targets)

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ (or 22+)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Nejo12/orgy.git
cd orgy

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

### Environment Variables

Create a `.env.local` file:

```bash
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here

# Database (Supabase)
DATABASE_URL=postgresql://xxx

# Email (Resend)
RESEND_API_KEY=re_xxx

# Analytics
GOOGLE_ANALYTICS_ID=G-xxx
```

## 📁 Project Structure

```
orgy/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (shop)/            # Shop layout group
│   │   │   ├── page.tsx       # Homepage
│   │   │   └── layout.tsx     # Shop layout with Header/Footer
│   │   └── layout.tsx         # Root layout
│   ├── components/
│   │   ├── ui/                # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Modal.tsx
│   │   ├── layout/            # Layout components
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── product/           # Product components (coming soon)
│   │   ├── home/              # Homepage sections (coming soon)
│   │   └── checkout/          # Checkout components (coming soon)
│   ├── lib/
│   │   ├── utils/             # Utility functions
│   │   ├── sanity/            # Sanity CMS config (coming soon)
│   │   ├── stripe/            # Stripe config (coming soon)
│   │   └── store/             # Zustand stores (coming soon)
│   └── styles/
│       └── globals.css        # Global styles + Tailwind
├── public/                    # Static assets
├── tailwind.config.ts         # Tailwind configuration
├── next.config.ts             # Next.js configuration
└── package.json
```

## 📜 Available Scripts

```bash
# Development
npm run dev              # Start dev server (localhost:3000)
npm run dev:clean        # Clear .next cache and start dev server

# Production
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run typecheck        # Run TypeScript type checking
npm run test:run         # Run tests once (non-watch)
npm run verify           # Lint + format check + tests + build

# Sanity CMS (coming soon)
npm run sanity           # Start Sanity Studio
npm run sanity:deploy    # Deploy Sanity Studio
```

### Hot Reload / Fast Refresh

Use `npm run dev` while coding.

- `npm start` runs `next start` (production mode), so hot reload is disabled there by design.
- If Fast Refresh appears stuck in development, run `npm run dev:clean`.

## 🎯 Roadmap

### Phase 1: Foundation ✅ (Current)
- [x] Next.js 15 setup with TypeScript
- [x] Tailwind CSS v4 with street culture design system
- [x] Base UI components (Button, Input, Card, Modal)
- [x] Header and Footer layout components
- [x] Initial homepage with hero section

### Phase 2: CMS & Products (In Progress)
- [ ] Initialize Sanity CMS
- [ ] Create product schemas
- [ ] Deploy Sanity Studio
- [ ] Product listing page
- [ ] Product detail page
- [ ] Product card components

### Phase 3: E-Commerce Core
- [ ] Shopping cart with Zustand
- [ ] Cart page
- [ ] Checkout flow
- [ ] Stripe payment integration
- [ ] Order confirmation

### Phase 4: User Features
- [ ] Authentication (NextAuth.js)
- [ ] User account pages
- [ ] Order history
- [ ] Wishlist

### Phase 5: Launch Prep
- [ ] Content migration
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Mobile testing
- [ ] Production deployment

### Future Enhancements
- Product reviews
- Discount codes
- Abandoned cart recovery
- Blog/news section
- Multi-language support (DE/EN)

## 🎨 Component Library

### Button
```tsx
import { Button } from "@/components/ui";

<Button variant="primary" size="lg">Shop Now</Button>
<Button variant="secondary">Learn More</Button>
<Button variant="ghost" isLoading>Loading...</Button>
```

### Input
```tsx
import { Input } from "@/components/ui";

<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
  error="Invalid email"
/>
```

### Card
```tsx
import { Card } from "@/components/ui";

<Card variant="elevated">
  <h3>Product Name</h3>
  <p>Description</p>
</Card>
```

### Modal
```tsx
import { Modal } from "@/components/ui";

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Quick View"
  size="lg"
>
  <p>Modal content</p>
</Modal>
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

The app works on any platform supporting Next.js 15:
- Netlify
- AWS Amplify
- Railway
- Self-hosted with Node.js

## 📊 Performance Targets

- Lighthouse Performance: 90+ (mobile)
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.5s
- Cumulative Layout Shift: <0.1

## 🔒 Security

- HTTPS only (enforced)
- Security headers configured
- Environment variables for secrets
- Rate limiting on API routes
- CSRF protection (NextAuth)
- Input validation (Zod)
- Stripe PCI compliance

## 📝 License

ISC License - See LICENSE file for details

## 🙏 Credits

- Design: Street culture aesthetic inspired by Supreme, Palace, BAPE
- Fonts: [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue), [Inter](https://fonts.google.com/specimen/Inter)
- Icons: [Lucide](https://lucide.dev/)

## 📧 Contact

- Website: [streetshop.at](https://streetshop.at)
- Email: info@streetshop.at
- Instagram: [@streetshop.at](https://instagram.com)

---

Built with 🔥 by the Streetshop team
