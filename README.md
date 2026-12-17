# Portfolio 2.0 — GitHub contribution calendar

Merge the `src` directory into the new portfolio. This replaces only GitHubActivity.tsx and adds a CSS file and a server route. Keep About.tsx, about.css, page.tsx, and other existing files.

1. Create an expiring classic GitHub personal access token at https://github.com/settings/tokens/new with only `read:user` selected. Do not grant repo or write permissions.
2. In your existing project-root `.env.local`, append `GITHUB_TOKEN=your_token_here`. Keep your existing EmailJS variables. Never use NEXT_PUBLIC_ or publish the token.
3. Make sure `.env.local` is ignored by Git. Run `git check-ignore .env.local` (it should print `.env.local`). If it doesn't, add `.env.local` to `.gitignore` before committing.
4. Restart `npm run dev`. Visit http://localhost:3000/api/github. The JSON should contain `total` and `weeks` only. Check your About card.
5. Keep private contributions enabled on GitHub if you want them counted; GitHub controls visibility and eligibility. The widget only publishes aggregate daily counts, never repo details. The yearly graph is not a commit-only count.
6. On Vercel, add GITHUB_TOKEN under Settings > Environment Variables (server only), then redeploy. Successful API responses may be cached for 15 minutes plus stale revalidation; counts are not instant. Missing, expired or restricted tokens show an unavailable message, not invented counts. Rotate the token when it expires.

No new npm dependencies. Requires the current Next.js App Router project (including next/server connection), and the existing icon libraries. A static export is not supported because this uses a server route.
