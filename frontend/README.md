# OccasionCart AI — Frontend

OccasionCart AI is an agentic shopping experience for occasion-based fashion. Instead of browsing products category by category, shoppers describe an event, their budget, style preferences, and what they already own. The app creates a coordinated look from the merchant catalog, supports conversational refinements, and keeps checkout under explicit user approval.

The frontend is a Next.js application that connects to the FastAPI backend in `../backend`.

## Features

- Natural-language occasion shopping with an AI stylist flow
- Budget-aware look planning using real, in-stock catalog products
- Conversational cart refinements
- Cart review, approval, checkout validation, and recovery flows
- Razorpay Checkout integration
- Merchant dashboard for analytics, sessions, orders, and audit activity

## Tech stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- Zustand for client-side shopping state
- Axios for API requests
- Lucide React icons
- Razorpay Checkout

## App routes

| Route | Purpose |
| --- | --- |
| `/` | Product landing page |
| `/shop` | Start an AI shopping session |
| `/shop/plan` | Review the generated look plan |
| `/shop/cart` | Review and edit the cart |
| `/shop/approval` | Explicitly approve the cart before checkout |
| `/shop/checkout` | Validate and pay for the approved cart |
| `/shop/recovery` | Resolve stock or price changes before checkout |
| `/shop/success` | Payment success confirmation |
| `/merchant` | Merchant commerce overview |
| `/merchant/analytics` | Merchant analytics |
| `/merchant/audit` | Audit timeline |
| `/merchant/sessions/[sessionId]` | Shopping-session detail |

## Prerequisites

- Node.js 20.9 or newer
- npm
- The OccasionCart backend running locally (required for API-backed flows)

## Setup

From this `frontend` directory:

```bash
npm install
```

Create `.env.local` with the backend API base URL:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

If this variable is omitted, the same local URL is used by default.

## Run locally

Start the backend first from `../backend`:

```bash
uvicorn app.main:app --reload
```

Then start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For backend configuration, database migrations, product seeding, and Razorpay test credentials, see [the backend README](../backend/README.md).

## Available scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Run the production server
npm run lint   # Run ESLint
```

## Project structure

```text
frontend/
├── app/            # Pages and route layouts
├── components/     # UI for shopping, cart, checkout, and merchant views
├── hooks/          # React hooks for agent, cart, and checkout actions
├── lib/            # API clients, types, constants, and utilities
├── public/         # Static assets
└── store/          # Zustand shopping-session store
```

## Payment and safety notes

Razorpay is loaded only when checkout is initiated. Use test credentials while developing. The AI may create and refine recommendations, but the shopper must review and approve the cart before payment.
