# Portfolio V2 — interactive project previews
Copy only src/components/Projects.tsx and src/components/projects.css into your new portfolio. Do not replace projects.ts or page.tsx. This patch is based on the original Phase 3 files; merge manually if you have made other edits to the same component/CSS.

Add your own screenshots to public/assets, matching each image path in src/data/projects.ts. The original filenames are listed there. If an image fails to load or is missing, the original artwork remains, with no preview button. Hover over the inner browser screen to reveal the image; click/tap or use Enter/Space on the preview button to pin/unpin the image. On desktop an unpinned screenshot stays visible while hovering, then returns to the logo on mouse leave. Reduced motion is respected. Empty GitHub links are hidden.

No new dependencies. Run npm run dev and check mouse hover, tap, keyboard and missing images. Full build/browser testing must be done in your project.
