---
name: animated-website
description: Build premium animated websites for any brand/product/context I give.
---

# Animated Website

Build high-craft, motion-driven websites section-by-section with strict animation discipline and browser verification.

## 1. Workflow

1. **Intake & Assumptions**: Extract `brand`, `goal`, `audience`, `pages/sections`, and `reference images` (if provided). If any are missing, make reasonable assumptions, state them upfront, and proceed without blocking.
2. **Build Section-by-Section**: Never build a full page in one pass. Implement **one component/section per task**, explicitly stating file ownership before editing.
3. **Verify Every Section**: After each section, verify in the browser before moving to the next:
   - Capture a **desktop screenshot**, **mobile screenshot**, and **scroll recording**.
   - Fix any horizontal overflow (`overflow-x`), cumulative layout shift (CLS), or animation jank before starting the next section.

## 2. Tech Stack

- **Default Stack**: Next.js (App Router) + TypeScript + Tailwind CSS.
- **Animation Libraries** (strictly two, no others):
  - **Framer Motion**: UI state, entrances, hover/focus micro-interactions, and layout transitions.
  - **GSAP + ScrollTrigger**: Pinned, scrubbed, and canvas scroll-sequence sections only.
- **Boundary Rule**: Never mix Framer Motion and GSAP on the same DOM element.

## 3. Design System

- **Visual Direction**:
  - If reference images are provided, extract palette, typography, and spacing from them.
  - Otherwise, design a distinct, context-appropriate palette and type system. Never use generic purple-blue gradients or glass-card AI aesthetics.
- **Structure & Copy**:
  - Enforce an `8px` spacing grid, semantic HTML, and mobile-first responsive layout.
  - Use the exact copy provided by the user. Never invent `lorem ipsum`.

## 4. Animation System

Define every animation explicitly with:
- **Trigger** (mount, scroll, hover, focus, click)
- **Target** (element/selector)
- **From -> To** (start and end values)
- **Duration** & **Ease**
- **Stagger** (if grouped)
- **Reverse behavior** (e.g., `play none none reverse` or `none`)

### Timing & Easing Standards
- **Micro-feedback**: `120-200ms`
- **Entrances**: `500-900ms`, `expo.out` / `power3.out`
- **Stagger**: `0.08-0.12s`
- **Hover / Focus**: minimum `0.3s` `ease-out` (never snap)

### Performance & Safety Rules
- Animate GPU-composited properties only: `transform`, `opacity`, and `clip-path`.
- Respect `prefers-reduced-motion` across all Framer Motion and GSAP animations.
- Always scope and clean up GSAP ScrollTriggers with `gsap.context()` on unmount.
- Every build must include purposeful motion: hero reveal, scroll reveals, at least one scrubbed/pinned moment, hover micro-interactions, and smooth section transitions. No animation without purpose.

## 5. Scroll Frame Sequence (Conditional)

Use **only** when the context requires a product or 3D scroll-driven frame sequence:
- Render with `<canvas>` using WebP frames stored in `/public/frames`.
- Keep total frame payload `< 15MB`.
- Preload the first `20` frames immediately; lazy-load remaining frames.
- Map normalized scroll progress (`0 -> 1`) to frame index with spring smoothing.
- Provide a static poster image fallback on mobile viewports.

## 6. Output Contract

- **Before building**: Output the build plan, ordered section list, and animation beats per section.
- **After each section**: Output verification proof (desktop/mobile screenshots + scroll recording check, confirming zero `overflow-x`, layout shift, or jank) and state which section to build next.
