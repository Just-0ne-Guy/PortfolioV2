# Portfolio V2 — CSS cleanup

This is a targeted update based on your uploaded portfolio-src.zip. It is NOT a full project.

## Install (keep your existing project)

1. Back up your current work (e.g. commit your changes on your existing Git branch or copy the src folder).
2. Extract this archive, then copy the included src folder into the root of your existing project. Merge the folders and replace the matching files. Do not delete your existing src folder. The archive contains only the files that changed.
3. Keep your existing assets, package.json, lockfile, and .env.local unchanged. No new packages or credentials are required.
4. Stop any running server. Run npm run build, then npm start.
5. Check desktop and mobile. Verify the orbit and profile image, GitHub activity cells, hover and pinned project previews, navigation, glow, contact form status and reduced-motion settings. Re-run Lighthouse on the production build.

## Changes

- Remove placeholder section/footer CSS that is no longer referenced.
- Remove obsolete full-year GitHub calendar, old chart and loading-state rules; merge the final 30-day calendar declarations without changing the existing effective mobile spacing.
- Consolidate the profile orbit, portrait, profile-details and approach-card CSS to their final values. Keep the 60px profile top padding at mobile breakpoints.
- Merge the mobile globe hide rule into the existing 700px media query; the desktop WebGL scene is untouched.
- Remove a redundant project screenshot opacity declaration; hover, tap, pinned and ready states remain unchanged.
- Move the disabled preloader and custom cursor styles into their own component-local imports. Neither component is activated; the original TSX files remain available if you later choose to restore either feature.
- Remove the unused preloader and useState imports from the page. Keep the existing ready = true behavior and all active animation hooks.

## Scope and verification

The original six active stylesheets contain 51,397 bytes and 495 leaf rules; the cleaned active stylesheets contain 45,283 bytes and 435 leaf rules (about 12% less raw source). These counts exclude optional stylesheets for inactive features and do not predict compressed production bundle size or Lighthouse score.

Static structural checks passed (balanced CSS blocks/declarations, local CSS imports resolve, removed class selectors are not referenced by live JSX, dynamic class selectors remain, and unrelated files are unchanged). The full Next.js build and browser rendering were not verified here: the upload contains only src, not dependencies/assets, and the local browser executable was unavailable. Please complete step 4 and 5 on your own project before deployment.

If you want to undo the cleanup, restore the original versions of the changed files and remove the two new optional component stylesheets.
