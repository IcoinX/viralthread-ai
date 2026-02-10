# ViralThread AI

Create viral threads for Twitter/X and Moltbook with AI-powered generation, scheduling, and analytics.

![ViralThread AI](https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=630&fit=crop)

## Features

- 🤖 **AI-Powered Generation** - Create viral hooks and threads using Grok AI
- 📅 **Smart Scheduling** - Schedule threads for optimal posting times
- 📊 **Analytics Dashboard** - Track impressions, engagement, and growth
- 🎨 **Template Library** - Access proven viral templates
- 💳 **Flexible Payments** - Stripe for cards + Base for crypto payments
- 🔐 **Secure Auth** - Supabase authentication
- 🌐 **Multi-Platform** - Twitter/X and Moltbook support

## Tech Stack

- **Framework:** Next.js 15 + TypeScript
- **Styling:** Tailwind CSS + Framer Motion
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Payments:** Stripe + Base (USDC)
- **AI:** xAI Grok API
- **Charts:** Recharts
- **State:** Zustand

## Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/viralthread-ai.git
cd viralthread-ai
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `XAI_API_KEY` - xAI API key for Grok

### 3. Database Setup

Run the SQL schema in Supabase SQL Editor:

```sql
-- Copy contents from supabase/schema.sql
```

### 4. Stripe Setup

1. Create products in Stripe Dashboard:
   - Pro Plan: $29/month
   - Agency Plan: $99/month

2. Copy the price IDs to your `.env.local`:
   ```
   NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_xxx
   NEXT_PUBLIC_STRIPE_AGENCY_PRICE_ID=price_xxx
   ```

3. Set up webhook endpoint for subscription events:
   - Endpoint: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### 5. xAI / Grok API Setup

1. Sign up at [xAI](https://x.ai)
2. Generate an API key
3. Add to `.env.local`:
   ```
   XAI_API_KEY=your_api_key
   ```

### 6. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/viralthread-ai.git
git push -u origin main
```

### 2. Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or use CLI:

```bash
npm i -g vercel
vercel
```

### 3. Environment Variables

Add all environment variables in Vercel Dashboard:
- Go to Project Settings → Environment Variables
- Add all variables from `.env.local`

### 4. Update Supabase Auth Redirects

In Supabase Dashboard:
- Go to Authentication → URL Configuration
- Add your production URL to "Redirect URLs"

### 5. Update Stripe Webhook

Update webhook endpoint to production URL:
```
https://yourdomain.com/api/webhooks/stripe
```

## Project Structure

```
viralthread-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/      # AI generation API
│   │   ├── auth/callback/     # Auth callback
│   │   ├── dashboard/         # Main app dashboard
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── providers.tsx      # App providers
│   ├── components/
│   │   ├── analytics-dashboard.tsx
│   │   ├── pricing.tsx
│   │   ├── schedule-calendar.tsx
│   │   ├── template-library.tsx
│   │   ├── thread-generator.tsx
│   │   ├── thread-list.tsx
│   │   └── ui/                # UI components
│   ├── lib/
│   │   ├── store.ts           # Zustand store
│   │   ├── stripe.ts          # Stripe config
│   │   ├── supabase.ts        # Supabase client
│   │   └── utils.ts           # Utilities
│   └── types/
│       └── index.ts           # TypeScript types
├── supabase/
│   └── schema.sql             # Database schema
├── .env.example
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## API Routes

### POST /api/generate

Generate a viral thread using AI.

**Request:**
```json
{
  "topic": "How to build a personal brand",
  "tone": "professional",
  "threadCount": 7,
  "platform": "twitter"
}
```

**Response:**
```json
{
  "success": true,
  "hooks": ["Hook 1...", "Hook 2...", "Hook 3..."],
  "thread": ["Tweet 1...", "Tweet 2...", ...]
}
```

### POST /api/checkout

Create a Stripe checkout session.

**Request:**
```json
{
  "priceId": "price_xxx",
  "userId": "user_uuid"
}
```

### POST /api/webhooks/stripe

Handle Stripe webhook events for subscription management.

## Pricing Tiers

| Feature | Free | Pro ($29/mo) | Agency ($99/mo) |
|---------|------|--------------|-----------------|
| Threads/month | 3 | Unlimited | Unlimited |
| Analytics | ❌ | ✅ | ✅ |
| Scheduling | ❌ | ✅ | ✅ |
| Templates | 5 public | All + custom | All + custom |
| Accounts | 1 | 1 | 10 |
| White-label | ❌ | ❌ | ✅ |
| API Access | ❌ | ❌ | ✅ |

## Customization

### Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  viral: {
    violet: "#8B5CF6",
    purple: "#A855F7",
    pink: "#EC4899",
  },
}
```

### Templates

Add custom templates to `supabase/schema.sql` seed data.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) for details

## Support

- Documentation: [https://docs.viralthread.ai](https://docs.viralthread.ai)
- Discord: [https://discord.gg/viralthread](https://discord.gg/viralthread)
- Email: support@viralthread.ai

---

Built with ❤️ by the ViralThread AI Team
