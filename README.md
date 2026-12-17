# Portfolio 2.0 — Phase 5

Adds a modular global animation layer to the Phase 4 portfolio. No new npm dependencies. Your existing Hero (including React Icons fix), About, Projects, Contact, Footer, layout, globals and EmailJS settings are untouched.

## Install

1. Extract the archive into a temporary folder.
2. Copy `src/components/CustomCursor.tsx`, `src/components/ExperienceEffects.tsx` and `src/components/experience.css` into your new portfolio's `src/components/` folder.
3. Either copy `src/app/page.tsx` over your Phase 4 page (only if you haven't edited it), or manually add the following import and component to your current page:

```tsx
import ExperienceEffects from '../components/ExperienceEffects';
```

Place the component directly after `<SmoothScroll />` in `Home`:

```tsx
<SmoothScroll />
<ExperienceEffects ready={ready} />
```

4. Run `npm run dev`. No new packages are required. Keep your original portfolio untouched.

## Effects

- Fine-pointer cursor follower: expands over links and buttons; dashed preview mode over the 3D hero and project artwork. Native cursor stays visible. Hidden while typing/selecting text, on touch devices, and under reduced motion.
- Magnetic resume and footer social links, with independent CSS translate to avoid fighting existing GSAP transforms.
- Scroll progress line across the top of the viewport.
- Active section navigation via `aria-current`, with desktop chapter shortcuts and a brief decorative scrambling label.
- One-time light sweep at the top of each section after the hero.
- Very subtle static grain and ambient blue edge lighting.
- Reduced-motion support for the new effects; no always-running animation loop when the cursor is stationary.

## Customization

All new visual styles are in `src/components/experience.css`. Lower `.exp-grain` opacity or set it to zero to turn grain off. Change the `.22` interpolation in `CustomCursor.tsx` to adjust follower responsiveness. Cursor styling lives under `.exp-cursor__ring`. Change `chapters` in `ExperienceEffects.tsx` if section IDs change. Remove `<ExperienceEffects ready={ready} />` from the page to disable the new layer; remove its import too.

## Verification

Run the site and scroll through all four sections. Check the top progress bar, active navbar state, desktop rail links, mouse follower, keyboard navigation, mobile layout, and reduced-motion emulation. Confirm project filters and contact form continue to work. The new source has been syntax-checked, but a full Next.js build and browser test in your actual project are still required.
