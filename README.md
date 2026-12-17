# Portfolio 2.0 — Phase 4: Contact and Footer

1. Copy the included `src` folder into the new Next.js project, merging directories. This replaces the Phase 3 `src/app/page.tsx` and adds three component files. It does not touch your existing hero, About, projects, navbar or global CSS. If you edited page.tsx yourself, manually import Contact and Footer and replace the placeholder contact section and footer with `<Contact />` and `<Footer />`.
2. `npm install @emailjs/browser` if you did not already install it. Existing GSAP, React Icons and Lucide dependencies are reused.
3. Copy `.env.example` to `.env.local` in the project root (not src). If `.env.local` already exists, merge the three values instead. Windows PowerShell: `Copy-Item .env.example .env.local` only if `.env.local` does not exist. Confirm `.env.local` is ignored by git. The example contains the original site's public browser identifiers, not a private credential. These public values are visible to visitors by design. Never use private keys in NEXT_PUBLIC variables.
4. Restart `npm run dev` after changing environment variables. In EmailJS, verify the service and template still work and that your new site's origin is allowed if you restrict origins. Keep the template fields `user_name`, `user_email`, `message` and a fixed recipient; set Reply-To to the visitor email if desired. Consider EmailJS's server-side anti-abuse controls/CAPTCHA for production; the honeypot and client cooldown are not a security boundary.
5. Test the contact form with a real message, check your inbox, test the email copy button, try keyboard navigation and mobile sizing. The form is disabled when configuration is missing; the direct email fallback is always available. No email was sent during development.
6. For Vercel deployment, set the same three environment variables in the project settings and redeploy.

Footer deliberately uses 2026 as a static year to avoid the previous Next.js prerender error. Update it manually when needed. No brand icons are imported from Lucide. ScrollTrigger respects reduced-motion preferences. The direct email and social links were carried over from the original portfolio. The availability line says open to remote roles; change that if it no longer applies.

Syntax was checked locally; no full Next.js build or live email delivery test was performed.
