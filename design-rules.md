# Design Rules - UI/UX Guidelines

> Behavioral patterns, component rules, and interaction guidelines for LUXE.
> Follow these rules to maintain consistency across the application.

---

## Component Behavior Rules

### Buttons

**Primary Button (Gold)**
- Use for main CTAs: "Add to Cart", "Buy Now", "Explore Collection"
- Maximum one primary button per viewport section
- Minimum touch target: 44x44px
- States: default → hover (lighter) → active (darker, slight scale) → disabled

**Secondary Button (Outline)**
- Use for secondary actions: "View Details", "Learn More"
- Can appear alongside primary buttons
- On hover, fill with gold, invert text color

**Icon Buttons**
- Always include `aria-label` for accessibility
- Minimum size: 40x40px
- Hover: subtle background or color change

### Cards

**Product Cards**
- Aspect ratio: 1:1 for grid, 4:3 for featured
- On hover: subtle border glow, slight lift (translateY -4px)
- 3D preview loads on hover (lazy)
- Price always visible, never hidden behind interaction

**Collection Cards**
- Full-bleed images with gradient overlay
- Text positioned bottom-left
- On hover: image zoom (scale 1.05)

### Forms & Inputs

**Text Inputs**
- Height: 48px minimum
- Border: 1px solid graphite
- Focus: gold border, subtle gold glow
- Error: red border, error message below
- Always use labels, never placeholder-only

**Select/Dropdown**
- Custom styled to match theme
- Smooth open/close animation
- Highlight on keyboard navigation

---

## Layout Rules

### Spacing Consistency
- **Page margins**: 24px (mobile), 48px (tablet), 64px (desktop)
- **Section gaps**: 96px between major sections
- **Card gaps**: 24px in grids
- **Component internal padding**: 16-24px

### Grid System
```
Mobile: 1 column
Tablet: 2 columns  
Desktop: 3-4 columns
Large: 4 columns max for products
```

### Container Widths
- **Max content width**: 1280px
- **Hero sections**: Full bleed, content centered
- **Text content**: Max 65ch for readability

---

## Interaction Patterns

### Hover States
- **Cards**: Border glow + subtle lift
- **Links**: Color change to gold + underline animation
- **Buttons**: Background shift + optional glow
- **Images**: Subtle zoom (1.02-1.05 scale)

### Loading States
- Use skeleton screens, not spinners (except 3D)
- Skeletons should pulse with shimmer animation
- Maintain layout stability (no layout shifts)

### Transitions
- All transitions must use `ease-luxury` timing function
- Duration: 200-300ms for UI, 500-800ms for reveals
- Never use linear timing for UI elements

### Scroll Behavior
- Smooth scrolling enabled globally
- Header hides on scroll down, shows on scroll up
- Parallax effects for hero sections (subtle, 0.5 factor max)
- Reveal animations trigger at 20% viewport intersection

---

## Accessibility Rules

### Color Contrast
- Text on backgrounds: minimum 4.5:1 ratio
- Large text (18px+): minimum 3:1 ratio
- Interactive elements: clearly distinguishable from static

### Focus Management
- Visible focus rings on all interactive elements
- Focus ring: 2px gold outline, 2px offset
- Skip link for keyboard users
- Trap focus in modals

### ARIA Requirements
- All images: descriptive `alt` text
- Icons without text: `aria-label`
- Dynamic content: `aria-live` regions
- Modals: `role="dialog"`, `aria-modal="true"`

### Motion
```typescript
// Always respect reduced motion preference
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

// Apply conditionally
animate={prefersReducedMotion ? false : animationConfig}
```

---

## Typography Rules

### Hierarchy
1. **One H1 per page** - Hero/page title only
2. **H2 for sections** - Major content divisions
3. **H3 for subsections** - Within sections
4. **Never skip levels** - H1 → H2 → H3, not H1 → H3

### Text Styling
- Body text: `text-platinum/80` (slight transparency for softness)
- Links: `text-gold` with underline on hover
- Captions: `text-xs uppercase tracking-widest`
- Prices: `font-sans` for numbers, no serifs

### Line Length
- Body paragraphs: 45-75 characters max
- Use `max-w-prose` or explicit character limits

---

## Image & Media Rules

### Image Optimization
- Format priority: AVIF > WebP > JPEG
- Always specify `width` and `height` to prevent CLS
- Use `priority` for above-fold images only
- Lazy load all below-fold images

### Aspect Ratios
| Content Type | Ratio |
|-------------|-------|
| Product grid | 1:1 |
| Product feature | 4:3 |
| Hero banner | 16:9 |
| Collection card | 3:4 |
| Thumbnail | 1:1 |

### Placeholder Strategy
- Use blur placeholder from smaller image
- Or use solid color matching product theme
- Never leave empty space during load

---

## Modal & Overlay Rules

### Modal Behavior
- Center vertically and horizontally
- Dark backdrop: `rgba(10, 10, 10, 0.9)`
- Animate in: fade + scale from 0.95
- Close on: backdrop click, Escape key, X button
- Lock body scroll when open

### Quick View
- Product quick view: max-width 600px
- Shows: image, title, price, add to cart
- "View Full Details" link to product page

### Cart Drawer
- Slide from right
- Width: 400px (desktop), full (mobile)
- Show item count in header

---

## Empty & Error States

### Empty States
- Always provide a clear message
- Include illustration or icon (subtle, on-brand)
- Provide action to resolve (e.g., "Browse Products")

### Error States
- Clear, human-readable error messages
- Never show technical jargon or stack traces
- Provide recovery action when possible
- Log errors silently for debugging

### 404 Page
- On-brand styling
- Search functionality
- Links to popular categories
- Subtle 3D element if appropriate

---

## Performance Rules

### Critical Rendering
- Above-fold content: inline critical CSS
- Fonts: preload display fonts, swap strategy
- 3D: never block initial render

### Bundle Optimization
- Dynamic import all 3D components
- Split routes at page level
- Lazy load below-fold sections

### Metrics Targets
| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| TTI | < 3.5s |
