# Design System - LUXE 3D Ecommerce

> A comprehensive design system for a premium luxury ecommerce experience.
> This document defines colors, typography, spacing, and visual guidelines.

---

## Brand Philosophy

LUXE represents understated elegance, precision craftsmanship, and timeless sophistication.
Every design decision should evoke the feeling of handling a fine timepiece or wearing exquisite jewelry.

**Core Principles:**
- **Minimalism**: Let products be the hero; UI should fade into the background
- **Elegance**: Subtle animations, refined transitions, no harsh movements
- **Precision**: Pixel-perfect alignment, consistent spacing, attention to detail
- **Luxury**: Dark themes, metallic accents, premium materials

---

## Color Palette

### Primary Colors (Dark Theme)
| Name | Hex | Usage |
|------|-----|-------|
| Luxury Black | `#0A0A0A` | Primary background, deep contrast |
| Charcoal | `#1A1A1A` | Card backgrounds, elevated surfaces |
| Graphite | `#2A2A2A` | Borders, subtle divisions |
| Slate | `#3A3A3A` | Disabled states, muted elements |

### Metallic Accents
| Name | Hex | Usage |
|------|-----|-------|
| Gold | `#C9A962` | Primary accent, CTAs, highlights |
| Gold Light | `#D4BC7E` | Hover states, emphasis |
| Gold Dark | `#A68B4B` | Active states, pressed buttons |
| Gold Muted | `#8B7355` | Subtle accents, borders |

### Secondary Metallics
| Name | Hex | Usage |
|------|-----|-------|
| Platinum | `#E5E4E2` | Primary text, headings |
| Platinum Light | `#F5F5F3` | High emphasis text |
| Platinum Dark | `#C0BFBD` | Secondary text |
| Rose Gold | `#B76E79` | Jewelry category accent |
| Champagne | `#F7E7CE` | Warm highlights, lighting |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Success | `#4A7C59` | Confirmation, in-stock |
| Warning | `#B8860B` | Low stock, attention |
| Error | `#8B3A3A` | Errors, out of stock |
| Info | `#4A6FA5` | Information, tips |

---

## Typography

### Font Families
```css
--font-display: 'Cormorant Garamond', Georgia, serif;  /* Headlines, hero text */
--font-serif: 'Playfair Display', Georgia, serif;       /* Subheadings, quotes */
--font-sans: 'Inter', system-ui, sans-serif;           /* Body, UI elements */
```

### Type Scale
| Class | Size | Line Height | Letter Spacing | Usage |
|-------|------|-------------|----------------|-------|
| `text-7xl` | 4.5rem | 1.1 | -0.02em | Hero headlines |
| `text-6xl` | 3.75rem | 1.1 | -0.02em | Page titles |
| `text-5xl` | 3rem | 1.1 | -0.02em | Section headers |
| `text-4xl` | 2.25rem | 1.2 | -0.02em | Product titles |
| `text-3xl` | 1.875rem | 1.3 | -0.02em | Card headers |
| `text-xl` | 1.25rem | 1.5 | normal | Subheadings |
| `text-base` | 1rem | 1.6 | normal | Body text |
| `text-sm` | 0.875rem | 1.5 | 0.01em | Captions, labels |
| `text-xs` | 0.75rem | 1.4 | 0.05em | Small labels |

### Font Weights
- **Light (300)**: Large headlines, elegant feel
- **Regular (400)**: Body text, descriptions
- **Medium (500)**: Labels, buttons
- **Semibold (600)**: Emphasis, subheadings
- **Bold (700)**: Strong emphasis only

---

## Spacing System

Based on 4px grid for precision.

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Tight spacing, icons |
| `space-2` | 8px | Small gaps, inline spacing |
| `space-3` | 12px | Related element spacing |
| `space-4` | 16px | Standard component padding |
| `space-6` | 24px | Section spacing |
| `space-8` | 32px | Large component margins |
| `space-12` | 48px | Section dividers |
| `space-16` | 64px | Page sections |
| `space-24` | 96px | Hero spacing |
| `space-32` | 128px | Major section breaks |

---

## Shadows & Effects

### Box Shadows
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
--shadow-luxury: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
--shadow-gold: 0 0 30px rgba(201, 169, 98, 0.3);
--shadow-inner-gold: inset 0 0 20px rgba(201, 169, 98, 0.1);
```

### Gradients
```css
--gradient-luxury: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%);
--gradient-gold: linear-gradient(135deg, #C9A962 0%, #D4BC7E 50%, #A68B4B 100%);
--gradient-fade-down: linear-gradient(to bottom, transparent, #0A0A0A);
--gradient-vignette: radial-gradient(ellipse at center, transparent 0%, #0A0A0A 70%);
```

---

## Animation Guidelines

### Timing Functions
```css
--ease-luxury: cubic-bezier(0.4, 0, 0.2, 1);     /* Smooth, elegant */
--ease-bounce-soft: cubic-bezier(0.34, 1.56, 0.64, 1); /* Subtle bounce */
```

### Duration Guidelines
| Duration | Usage |
|----------|-------|
| 150ms | Micro-interactions, hover states |
| 300ms | Button clicks, toggles |
| 500ms | Page transitions, modals |
| 800ms | Hero animations, reveals |
| 1000ms+ | 3D rotations, ambient effects |

### Animation Principles
1. **Subtle is key**: Prefer opacity/transform over scale/rotate
2. **Stagger children**: Use 100-150ms delays between items
3. **Ease out**: End animations smoothly, never abruptly
4. **Reduce motion**: Respect `prefers-reduced-motion`

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-none` | 0 | Sharp edges for luxury feel |
| `rounded-sm` | 2px | Buttons, inputs |
| `rounded` | 4px | Cards, containers |
| `rounded-lg` | 8px | Large cards, modals |
| `rounded-full` | 9999px | Avatars, badges |

---

## Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `z-base` | 0 | Default layer |
| `z-elevated` | 10 | Cards, dropdowns |
| `z-sticky` | 20 | Sticky headers |
| `z-overlay` | 30 | Overlays, backdrops |
| `z-modal` | 40 | Modals, dialogs |
| `z-popover` | 50 | Popovers, tooltips |
| `z-max` | 100 | Emergency overrides |

---

## Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |
