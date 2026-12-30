# GATE DA 2027 · Deep Prep

A framework-free static study companion for the GATE Data Science & Artificial Intelligence paper. Open `index.html` locally, or deploy the three files to Vercel, Cloudflare Pages, GitHub Pages, or any static web host.

## What is included

- A two-hour daily plan from 9 December 2026 through 30 November 2027.
- 40 text-first learning modules spanning the supplied DA syllabus plus General Aptitude.
- Automatic overdue highlighting and a recovery calculation (each missed day adds two hours, spread across the next four sessions).
- Spaced revision at 1, 7, 21, and 60 days after a completed module.
- A dated test series, a 20-question diagnostic mixed-format mock, an error log, and a 50/10 focus timer.
- Curated books, courses, and official exam links.
- Local backup export/import.

The topic weightage shown is a planning estimate supplied for this study plan. General Aptitude is fixed at 15 marks; always follow the official GATE website for final exam instructions and syllabus.

## Storage and privacy

Progress is kept in browser `localStorage` under one app key. This persists after closing the tab, but is tied to the browser and domain; clearing site data clears it. Use **Export backup** periodically, particularly before changing browsers or domains.

`sessionStorage` is intentionally not used because it is deleted when the browsing session ends. A static site cannot privately sync progress between devices on its own. For free cloud sync later, add Firebase Auth + Firestore or Supabase; both have free tiers. The current app works fully without either service.

## Optional Google-only sign-in

The Google sign-in button is intentionally optional. It identifies the learner in the browser but does **not** sync their progress without a database.

1. Create a **Web application** OAuth client in [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Add the final deployed site origin (for example `https://your-site.vercel.app`) to **Authorized JavaScript origins**. Add `http://localhost` only if you use a local server.
3. In the site, go to **Settings**, paste the resulting `…apps.googleusercontent.com` client ID, and select **Enable Google sign-in**.

For a production app that makes access decisions or stores user data server-side, verify the Google ID token on a server. This static version never sends the identity token or study data anywhere.

## Deployment

### Vercel

Import this directory as a project. It has no build step: set the framework preset to **Other**, then deploy.

### Cloudflare Pages

Create a Pages project from this directory/repository. Use no build command and set the output directory to the project root.

Because all data is local, deploying the same files under a different domain gives that domain a separate progress store; export before migrating.
