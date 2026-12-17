# Portfolio 2.0 — Phase 1

Copy the contents of `src/` into the new Next.js project's `src/` directory. Only replace the included files. Keep the other components you created for future phases. This patch assumes the App Router, TypeScript, and Tailwind CSS v4 (the current starter uses `@import 'tailwindcss'`). For a Tailwind v3 starter, retain its existing Tailwind directives instead.

Install the required libraries if you have not already done so:

```bash
npm install gsap three @react-three/fiber lenis lucide-react
npm install -D @types/three
```

Copy your real resume into `public/assets/Chris_Maffei_Resume.pdf` to enable the navbar resume link. No asset files from your old portfolio were included or changed. The 3D scene is generated in code and needs no model file. Google Fonts are optional; local system font fallbacks are included.

Run `npm run dev` and open `http://localhost:3000`. Test mouse interaction on the 3D sphere, anchor navigation, keyboard navigation, mobile sizes, and reduced-motion mode. Run `npm run build` before deploying.

Phase 1 includes an animated hero, navbar, intro, interactive 3D sphere, magnetic buttons and smooth scrolling. About, Projects and Contact are temporary anchor sections. The actual project gallery, contact form, and other components are planned for later; no email is sent in this phase. GitHub and LinkedIn URLs are taken from your original portfolio HTML and have not been live-verified. The loader animates branding rather than claiming to measure network loading progress.
