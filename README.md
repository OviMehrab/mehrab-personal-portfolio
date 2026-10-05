# Mehrab Hossain — Personal Portfolio

A personal, commerce-focused portfolio for Mehrab Hossain, Digital Commerce Partner based in Dhaka, Bangladesh. Built around Shopify, brand design, creative direction, Meta advertising, conversion thinking, and the complete customer journey.

The website includes ten homepage sections, three reusable case studies, a keyboard-accessible mobile menu, a Netlify project inquiry form, reduced-motion support, a custom MH identity, and intentionally designed project concept artwork. No client metrics, awards, testimonials, or performance statistics have been invented.

## Technology

React 19, Vite 7, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React, React Router, and self-hosted Manrope Variable. The production build prerenders the homepage and case studies to HTML for reliable initial rendering and page-specific search/social metadata. No database, CMS, paid API, or proprietary backend is required.

## Install and run

Use Node.js **22.12 or later** (Node 22 LTS is configured on Netlify).

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` starts the local Vite server. `npm run build` checks TypeScript, builds the client and server render, then writes prerendered pages, `robots.txt`, and `sitemap.xml` to `dist`. `npm run preview` serves the production build locally. `npm run typecheck` checks types without producing a build. The temporary `.ssr` folder is removed after a successful build.

## Edit content

Edit **`src/data/portfolio.ts`**. It contains identity, titles, bio, location, email, social links, homepage copy, project information and imagery, capability descriptions, process, values, tools, form options, SEO settings, and case study copy.

The component files handle layout and behavior. All three case study routes share `src/pages/CaseStudy.tsx`:

- `/work/flexora`
- `/work/lumeryn`
- `/work/surprise-bangladesh`

Add projects to the data array to generate new routes and sitemap entries automatically. The first project supplies the hero workspace image. Colors, spacing, typography, and responsive breakpoints live in `src/styles/global.css`, alongside Tailwind's theme tokens.

## Replace project images

Current images are **illustrative design concepts**, labeled on the site and in the artwork. They are not screenshots or evidence of live project work. Replace them with your own approved project images before presenting them as actual deliverables.

| Project | Cover | Gallery detail | Mobile gallery |
| --- | --- | --- | --- |
| Flexora | `public/projects/flexora-cover.svg` | `public/projects/flexora-detail.svg` | `public/projects/flexora-mobile.svg` |
| Lumeryn | `public/projects/lumeryn-cover.svg` | `public/projects/lumeryn-detail.svg` | `public/projects/lumeryn-mobile.svg` |
| Surprise Bangladesh | `public/projects/surprise-bangladesh-cover.svg` | `public/projects/surprise-bangladesh-detail.svg` | `public/projects/surprise-bangladesh-mobile.svg` |

Prefer optimized WebP or AVIF exports around **1600 × 1100**. Place replacements in `public/projects/` and update `cover`, `coverAlt`, and `gallery` in the data file. Public URLs omit `/public`, for example `/projects/flexora-cover.webp`. Update the concept notices in `portfolio.work.imageNotice`, `portfolio.caseStudy.visualNotice`, and `portfolio.caseStudy.galleryLabel` when real imagery is in place. The SVG concepts are lightweight and can be retained until your real artwork is ready.

The About section uses the MH monogram. To add a genuine portrait, put it in `public/profile/` and set `profileImage` and `profileImageAlt` in the data file. No stock person is used.

`public/brand/mh-monogram.svg` is the favicon. `public/brand/social-preview.png` is the 1200 × 630 social preview; its editable vector source is alongside it.

## Contact and social information

`portfolio.email` and the LinkedIn/Instagram `url` fields are deliberately empty. Enter your real details. An empty email hides the mail link while leaving the project form available; empty social URLs display inactive, accessible placeholders without broken links. No email address has been invented.

Set `portfolio.siteUrl` to the full public origin (for example your actual HTTPS custom domain, without a trailing slash) once chosen. The build otherwise reads Netlify's `URL` / `DEPLOY_PRIME_URL` variables. With no known origin, it omits canonical and absolute social-image URLs and leaves the sitemap empty rather than publishing a fake domain. Netlify builds automatically populate these values. To test a canonical origin locally, set `URL` in the shell before running the build.

## Deploy with GitHub → Netlify

1. In Netlify, choose **Add new project → Import an existing project** and connect GitHub.
2. Select this repository and the intended branch, normally `main`.
3. Use the settings below; `netlify.toml` already contains them.
4. Deploy. Confirm the homepage and all three case-study URLs load directly.
5. Open Forms in the Netlify dashboard, enable form detection if needed, and redeploy.
6. Configure submission email notifications with your real receiving address in Netlify. Setting the portfolio email alone does not configure form notifications.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Base directory | Leave empty when these files are at the repository root |
| Node version | `22` |

The `/* → /index.html` status-200 rewrite supports client-side routes. It does not force rewriting existing files, so prerendered case-study HTML and static assets take precedence. Security headers and immutable caching for hashed build assets are included. If placing the project in a monorepo, set the Netlify base directory to the project folder.

## How Netlify Forms works

The static hidden form in `index.html` lets Netlify detect the fields at deploy time. The visible React form uses the same `project-inquiry` name and fields, includes the required hidden `form-name`, and sends a URL-encoded POST. A hidden honeypot reduces automated spam. Native required/email/minimum-length validation, whitespace checks, a loading state, a request timeout, a success state, and retryable errors are included. Netlify removes form-detection attributes during deployment, so the React form allows that specific hydration attribute difference.

Netlify Forms does **not** process submissions on a plain Vite dev/preview server. Local submission shows a clear message that nothing was sent. After deploying, send one genuine test inquiry and confirm it appears in Netlify's Forms dashboard before relying on it. Netlify's plan-specific form allowance applies; no paid service is necessary to build or run the portfolio. Use the dashboard to configure notifications and manage submissions. See [official setup](https://docs.netlify.com/manage/forms/setup/).

## Connect a custom domain

In Netlify, open **Domain management → Add a domain → Add a domain you already own**. Follow the displayed instructions for Netlify DNS or your current DNS provider, then let Netlify provision HTTPS. Set `portfolio.siteUrl` to the preferred domain and redeploy to update canonical, Open Graph, Twitter, robots, and sitemap URLs. Keep a single preferred hostname and redirect alternate hostnames through Netlify. See [official domain instructions](https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/).

## Launch checklist and optional refinements

- Add real email/social links and approved screenshots; review case-study language against your actual involvement.
- Enable Netlify Forms and verify a real submission and notification after deployment.
- Connect your domain and inspect the generated canonical and sitemap URLs.
- Optionally add a real portrait, richer approved project galleries, and privacy-conscious analytics.
- Run Lighthouse against the deployed production URL. Fonts are local, artwork dimensions are reserved, galleries are lazy-loaded, and reduced motion is supported; no unverified Lighthouse score is claimed.

The local build and browser verification are separate from live Netlify delivery. Actual submission receipt and domain provisioning must be checked after the first Netlify deployment.
