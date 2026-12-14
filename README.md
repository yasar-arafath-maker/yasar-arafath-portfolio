# Yasar Arafath S — Portfolio

Personal software developer portfolio for **Yasar Arafath S**, a final-year B.Tech Information Technology student at K. Ramakrishnan College of Technology (KRCT), Trichy (graduating 2027).

Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router v6**. Designed for `$0` static hosting on **Cloudflare Pages** with zero backend dependencies.

---

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run lint        # ESLint (TypeScript + React Hooks + jsx-a11y)
npm run test        # Vitest data-integrity checks
npm run build       # Production build into dist/
npm run check       # Runs all four checks sequentially
```

---

## Folder Structure

```text
src/
  components/   # Reusable UI primitives (Avatar, Badge, Button, Card, Navbar, Footer, etc.)
  sections/     # Main one-page portfolio sections (Hero through Contact)
  pages/        # Route-level pages (HomePage, code-split ProjectCaseStudy and NotFound)
  data/         # All editable content lives here (strongly typed, zero hard-coded copy in UI)
  assets/       # Source SVG graphic / optional portrait or resume asset
  styles/       # Self-hosted font imports (Space Grotesk & Inter) and Tailwind CSS layer
public/
  _redirects    # Cloudflare Pages SPA fallback: /* /index.html 200
  robots.txt
  sitemap.xml
  favicon.svg / favicon-32x32.png / apple-touch-icon.png / og-image.png / site.webmanifest
tests/
  data-integrity.test.ts
```

---

## Updating Content (`src/data/*.ts`)

All portfolio content lives in `src/data/*.ts`:

- **Profile, Contact & Resume**: `src/data/profile.ts`
- **Social Links**: `src/data/social.ts`
- **Technical Skills**: `src/data/skills.ts`
- **Areas of Expertise**: `src/data/expertise.ts`
- **Projects & Case Studies**: `src/data/projects.ts`
- **Technical Experience**: `src/data/experience.ts`
- **Education**: `src/data/education.ts`
- **Certifications (hidden while empty)**: `src/data/certifications.ts`
- **Achievements (hidden while empty)**: `src/data/achievements.ts`

### Example: Adding a Certification

Open `src/data/certifications.ts` and add an entry — the **Certifications & Training** section and navigation link will automatically appear:

```ts
export const certifications: CertificationItem[] = [
  {
    id: 'java-foundations',
    title: 'Java Programming Fundamentals',
    issuer: 'NPTEL / Coursera',
    date: '2025',
    credentialUrl: 'https://example.org/verify/123',
    skills: ['Java', 'OOP'],
  },
];
```

### Example: Updating a Pending Project (`projects.ts`)

Locate the project in `src/data/projects.ts`, change `status` to `'documented'`, fill in `technologies`, `features`, optional `repoUrl` / `liveUrl`, and add its `caseStudy` object:

```ts
{
  slug: 'fraud-detection-ml',
  name: 'Fraud Detection using Machine Learning',
  summary: 'Short factual summary of the system.',
  status: 'documented',
  categories: ['AI & ML'],
  technologies: ['Python', 'Scikit-learn'],
  features: ['Feature engineering pipeline', 'Model evaluation'],
  repoUrl: 'https://github.com/yasar-arafath-maker/fraud-detection-ml',
  caseStudy: {
    overview: '...',
    problem: '...',
    approach: '...',
    architectureFlow: [
      { label: 'Input Processing', detail: '...' },
    ],
  },
}
```

### Updating Your Avatar Photo

1. Replace `public/avatar.jpg` with an updated optimized portrait (WebP/AVIF or JPEG).
2. In `src/data/profile.ts`, keep `avatarUrl: '/avatar.jpg'` (or update the filename, or set `undefined` to fall back to the `YA` monogram avatar).

### Adding Your Resume PDF

1. Place your finalized resume PDF at `public/resume.pdf` (or import from `src/assets/resume.pdf`).
2. In `src/data/profile.ts`, set `resumePdfUrl: '/resume.pdf'`.
3. The Resume section and Hero `"Download Resume"` CTA will automatically switch to direct PDF download.

---

## Deployment Pipeline (Cloudflare Pages)

- **Live URL**: https://yasar-arafath-portfolio.pages.dev
- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Production branch**: `main`
- **SPA Routing**: Handled via `public/_redirects` (`/*    /index.html   200`), ensuring direct visits and hard refreshes on `/projects/:slug` resolve cleanly without 404 errors.
- **CI**: Automated on push/PR to `main` via `.github/workflows/ci.yml` (`npm run check`).
- **Deploy CLI**: `npm run build && npx wrangler pages deploy dist --project-name=yasar-arafath-portfolio --branch=main` (or connect `yasar-arafath-maker/yasar-arafath-portfolio` in Cloudflare Dashboard **Workers & Pages → Connect to Git** for automatic builds on every push to `main`).
