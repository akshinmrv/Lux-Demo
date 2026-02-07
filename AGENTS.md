# AGENTS.md - AI Agent Instructions

> This document provides essential information for AI coding agents operating in this repository.
> It covers build commands, testing procedures, code style, and project conventions.

---

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (localhost:3000) |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues automatically |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | TypeScript type checking |
| `npm test` | Run all tests (Vitest) |
| `npm run test:run` | Run tests once (CI mode) |
| `npm run e2e` | Run Playwright E2E tests |

---

## Build & Development Commands

### Development
```bash
npm run dev          # Start Next.js dev server with hot reload
npm run build        # Create production build
npm run start        # Start production server
```

### Linting & Formatting
```bash
npm run lint         # Check for linting errors
npm run lint:fix     # Auto-fix linting errors
npm run format       # Format all files with Prettier
npm run format:check # Check formatting without changing files
npm run type-check   # Run TypeScript compiler check
```

### Testing

#### Unit Tests (Vitest)
```bash
npm test                           # Run tests in watch mode
npm run test:run                   # Run all tests once
npm run test:coverage              # Run with coverage report
npm run test:ui                    # Open Vitest UI

# Run a single test file
npm test -- src/lib/utils.test.ts

# Run tests matching a pattern
npm test -- --grep "formatPrice"

# Run tests in a specific directory
npm test -- src/components/
```

#### E2E Tests (Playwright)
```bash
npm run e2e                        # Run all E2E tests
npm run e2e:ui                     # Open Playwright UI

# Run specific E2E test file
npx playwright test e2e/home.spec.ts

# Run in headed mode (see browser)
npx playwright test --headed
```

---

## Code Style Guidelines

### File Naming
- **Components**: PascalCase (`ProductCard.tsx`, `HeroScene.tsx`)
- **Utilities/Hooks**: camelCase (`useCart.ts`, `formatPrice.ts`)
- **Types**: PascalCase files, PascalCase types (`Product.ts` exports `type Product`)
- **Constants**: SCREAMING_SNAKE_CASE for values, camelCase for files
- **Test files**: Same name with `.test.ts` or `.spec.ts` suffix

### Import Order
Imports should be organized in this order (enforced by ESLint):
```typescript
// 1. React/Next.js imports
import { useState, useEffect } from 'react';
import Link from 'next/link';

// 2. Third-party libraries
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';

// 3. Internal aliases (@/*)
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/stores/cartStore';
import { cn } from '@/lib/utils';

// 4. Relative imports (minimize these)
import { ProductModel } from './ProductModel';

// 5. Types (use 'import type' when possible)
import type { Product } from '@/types';
```

### TypeScript Conventions
- **Strict mode enabled** - no `any` types without justification
- Use `type` for object shapes, `interface` for extendable contracts
- Prefer `unknown` over `any` for truly unknown types
- Use `satisfies` for type-safe object literals
- Enable `noUncheckedIndexedAccess` - always handle undefined

```typescript
// Prefer
type ProductCategory = 'watches' | 'jewelry' | 'accessories';
interface CartItem { id: string; quantity: number; }

// Avoid
interface ProductCategory {} // Don't use interface for unions
const data: any = fetch();   // Never use any
```

### Component Patterns
```typescript
// Use 'use client' only when needed (interactivity, hooks, browser APIs)
'use client';

import { type ComponentProps } from 'react';

// Props type defined above component
interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
}

// Function declaration with explicit return type for complex components
export function Button({ variant = 'primary', isLoading, ...props }: ButtonProps) {
  return (
    <button
      className={cn('btn', variant === 'primary' && 'btn-luxury')}
      disabled={isLoading}
      {...props}
    />
  );
}
```

### Styling with Tailwind
- Use the `cn()` utility from `@/lib/utils` for conditional classes
- Prefer Tailwind classes over custom CSS
- Use CSS variables from `globals.css` for theme colors
- Group related classes: layout → spacing → typography → colors → effects

```typescript
// Good
className={cn(
  'flex items-center justify-center',  // Layout
  'px-4 py-2',                          // Spacing
  'text-sm font-medium',                // Typography
  'bg-gold text-luxury-black',          // Colors
  'transition-all hover:bg-gold-light', // Effects
  isActive && 'ring-2 ring-gold'        // Conditional
)}
```

### Error Handling
```typescript
// Use Result pattern for operations that can fail
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

// Async operations with try-catch
async function fetchProduct(id: string): Promise<Result<Product>> {
  try {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) {
      return { ok: false, error: new Error(`HTTP ${response.status}`) };
    }
    const data = await response.json();
    return { ok: true, value: data };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error : new Error(String(error)) };
  }
}
```

### 3D Components (React Three Fiber)
```typescript
// Always wrap 3D scenes in Suspense with fallback
<Suspense fallback={<LoadingSpinner />}>
  <Canvas>
    <Scene />
  </Canvas>
</Suspense>

// Use dynamic imports for 3D components (reduces bundle size)
const ProductScene = dynamic(() => import('@/components/3d/ProductScene'), {
  ssr: false, // 3D cannot render on server
});

// Dispose of geometries and materials in useEffect cleanup
useEffect(() => {
  return () => {
    geometry.dispose();
    material.dispose();
  };
}, []);
```

---

## State Management (Zustand)

```typescript
// Store pattern with TypeScript
interface StoreState {
  items: Item[];
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
}

export const useStore = create<StoreState>()((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ 
    items: state.items.filter((i) => i.id !== id) 
  })),
}));
```

---

## Testing Guidelines

### Unit Test Structure
```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

---

## Project-Specific Notes

- **Theme**: Premium luxury aesthetic with dark theme, gold accents
- **Target**: High-end ecommerce for watches, jewelry, accessories
- **3D**: React Three Fiber with optimized models, PBR materials
- **Performance**: Lazy load 3D, optimize images, code split routes
- **Accessibility**: WCAG 2.1 AA compliance, keyboard navigation, ARIA labels
