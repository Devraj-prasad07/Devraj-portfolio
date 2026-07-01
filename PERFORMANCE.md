# Performance Budgets and Tracking

This document tracks performance goals, bundle size constraints, and the measures taken to ensure the site remains fast on all devices.

## Budgets
- **Lighthouse Performance Score:** ≥ 90 on Mobile, ≥ 95 on Desktop
- **First Contentful Paint (FCP):** < 1.5s on 4G
- **Time to Interactive (TTI):** < 3.0s on 4G
- **Cumulative Layout Shift (CLS):** ~0
- **Initial JS Bundle Size:** < 200KB gzipped

## Measures Taken
1. **Fonts:** Limited to two font families (optimized via `next/font`).
2. **Images:** Utilizing `next/image` for automatic compression (WebP/AVIF) and lazy loading below-the-fold content.
3. **3D Assets:** 
   - `ssr: false` on React Three Fiber elements to prevent server rendering blocking.
   - Dynamic imports for all WebGL-related code so it is only loaded client-side after the initial paint.
   - Low-end device detection via `prefers-reduced-motion` media query and simplified fallback.
4. **Layout Shift:** Adding explicit minimum heights to 3D canvas containers to avoid layout shift once loaded.
