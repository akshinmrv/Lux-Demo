# Architecture - Technical Design Document

> Technical architecture, folder structure, data flow, and development patterns for LUXE.
> This document guides architectural decisions and codebase organization.

---

## Tech Stack Overview

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 15 (App Router) | SSR, routing, API |
| 3D Engine | React Three Fiber + Drei | WebGL rendering |
| Styling | Tailwind CSS | Utility-first CSS |
| Animation | Framer Motion | Page & UI animations |
| State | Zustand | Lightweight global state |
| Testing | Vitest + Playwright | Unit & E2E tests |
| Language | TypeScript (strict) | Type safety |

---

## Folder Structure

```
src/
├── app/                        # Next.js App Router
│   ├── (shop)/                # Route group for shop pages
│   │   ├── page.tsx           # Home page
│   │   ├── products/          # Product pages
│   │   │   ├── page.tsx       # Products list
│   │   │   └── [slug]/        # Dynamic product page
│   │   │       └── page.tsx
│   │   ├── collections/       # Collections
│   │   ├── cart/              # Cart page
│   │   └── checkout/          # Checkout flow
│   ├── api/                   # API routes
│   │   └── products/
│   ├── layout.tsx             # Root layout
│   ├── globals.css            # Global styles
│   └── not-found.tsx          # 404 page
│
├── components/
│   ├── ui/                    # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── 3d/                    # React Three Fiber components
│   │   ├── scenes/            # Complete 3D scenes
│   │   │   ├── HeroScene.tsx
│   │   │   └── ProductScene.tsx
│   │   ├── models/            # 3D model components
│   │   │   ├── WatchModel.tsx
│   │   │   └── RingModel.tsx
│   │   └── effects/           # Post-processing, particles
│   │       └── GoldParticles.tsx
│   └── layout/                # Layout components
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── HeroSection.tsx
│
├── lib/                       # Utilities and helpers
│   ├── utils.ts               # General utilities (cn, formatPrice)
│   ├── api.ts                 # API client functions
│   └── constants.ts           # App constants
│
├── stores/                    # Zustand stores
│   ├── cartStore.ts           # Shopping cart state
│   ├── uiStore.ts             # UI state (modals, drawers)
│   └── productStore.ts        # Product filters, sorting
│
├── hooks/                     # Custom React hooks
│   ├── useCart.ts             # Cart operations hook
│   ├── useMediaQuery.ts       # Responsive breakpoints
│   └── use3DLoader.ts         # 3D model loading
│
├── types/                     # TypeScript type definitions
│   ├── index.ts               # Barrel export
│   ├── product.ts             # Product types
│   └── cart.ts                # Cart types
│
├── styles/                    # Additional styles
│   └── fonts.ts               # Font configurations
│
└── test/                      # Test utilities
    └── setup.ts               # Vitest setup

public/
├── models/                    # GLB/GLTF 3D models
├── textures/                  # HDR, environment maps
├── images/                    # Static images
└── fonts/                     # Self-hosted fonts (if any)

e2e/                           # Playwright E2E tests
├── home.spec.ts
└── cart.spec.ts
```

---

## Data Flow Architecture

### Client-Side State (Zustand)
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Component  │────▶│    Store    │◀────│  Component  │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │
       │                   ▼
       │            ┌─────────────┐
       │            │  Persist    │
       │            │ (localStorage)│
       └───────────▶└─────────────┘
```

### Server Data Flow
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  Next.js    │────▶│  Database/  │
│  Component  │     │  API Route  │     │  External   │
└─────────────┘     └─────────────┘     └─────────────┘
       ▲                   │
       │                   ▼
       │            ┌─────────────┐
       └────────────│   Cache     │
                    │  (React Q)  │
                    └─────────────┘
```

---

## Component Architecture

### Component Categories

**Server Components (default)**
- Pages and layouts
- Data fetching components
- Static content

**Client Components ('use client')**
- Interactive UI (buttons, forms)
- 3D scenes (Canvas, R3F)
- Animations (Framer Motion)
- State-dependent UI

### Component Composition Pattern
```typescript
// Page (Server Component)
export default async function ProductPage({ params }: Props) {
  const product = await fetchProduct(params.slug);
  
  return (
    <main>
      <ProductHeader product={product} />
      <ProductScene product={product} />  {/* Client */}
      <ProductDetails product={product} />
      <AddToCartButton product={product} /> {/* Client */}
    </main>
  );
}
```

---

## State Management Patterns

### Zustand Store Structure
```typescript
interface Store {
  // State
  items: Item[];
  isLoading: boolean;
  
  // Actions (mutations)
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
  
  // Computed (derived state)
  getTotalCount: () => number;
}
```

### When to Use What
| State Type | Solution |
|------------|----------|
| Server data | Server Components + fetch |
| Form state | React useState / useForm |
| Global UI | Zustand (uiStore) |
| Cart | Zustand + persist |
| URL state | useSearchParams |

---

## API Design

### API Route Structure
```typescript
// app/api/products/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  
  // Fetch and return data
  return Response.json({ products });
}

// app/api/products/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const product = await getProduct(params.id);
  if (!product) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }
  return Response.json(product);
}
```

### Error Response Format
```typescript
interface ApiError {
  error: string;
  code: string;
  details?: Record<string, string>;
}
```

---

## Performance Patterns

### Code Splitting
```typescript
// Dynamic import for 3D components
const ProductScene = dynamic(
  () => import('@/components/3d/scenes/ProductScene'),
  { 
    ssr: false,
    loading: () => <SceneSkeleton />
  }
);
```

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/images/product.jpg"
  alt="Product name"
  width={800}
  height={800}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL={blurHash}
/>
```

### 3D Asset Loading
- Use Draco compression for GLB files
- Implement progressive loading for complex models
- Cache models in browser IndexedDB

---

## Testing Strategy

### Unit Tests (Vitest)
- Test utilities and pure functions
- Test component rendering
- Test store actions

### Integration Tests
- Test API routes
- Test complex component interactions

### E2E Tests (Playwright)
- Critical user flows (browse, add to cart, checkout)
- Cross-browser compatibility
- Mobile responsiveness

---

## Security Considerations

- Sanitize all user inputs
- Use HTTPS only
- Implement CSRF protection
- Rate limit API endpoints
- Never expose secrets client-side
- Validate on server, not just client
