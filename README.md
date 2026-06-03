# Solar electrical technology and engineering solution Inc Liberia

Marketing website for **Solar electrical technology and engineering solution Inc Liberia** — a Liberia-based solar and electrical engineering company serving homes, businesses, and institutions with design, installation, maintenance, and technical support.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- Responsive, brand-aligned UI (colors derived from company logo)
- Multi-page site: Home, About, Services, Projects, FAQ, Contact
- Dedicated service detail pages (`/services/[slug]`)
- Contact form with server-side validation
- Email delivery via Nodemailer (SMTP)
- Floating WhatsApp quick-contact button
- SEO metadata, Open Graph image, and JSON-LD structured data

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, highlights, service preview, focus areas |
| `/about` | Mission, vision, core values |
| `/services` | Full service catalog |
| `/services/[slug]` | Individual service details |
| `/projects` | Project showcase and outcomes |
| `/faq` | Frequently asked questions |
| `/contact` | Contact info and inquiry form |

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Nodemailer](https://nodemailer.com/) (contact form emails)

## Getting Started

### Prerequisites

- Node.js 18.18+ (or 20+ recommended)
- npm, yarn, or pnpm

### Install dependencies

```bash
npm install
# or
yarn
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Public site URL (used for metadata and Open Graph) |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (e.g. `587` or `465`) |
| `SMTP_SECURE` | `true` for TLS on port 465, otherwise `false` |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password or app password |
| `CONTACT_FROM_EMAIL` | Sender address for form emails |
| `CONTACT_TO_EMAIL` | Recipient (owner inbox) |

The contact API returns `503` with a clear message if SMTP is not configured. Form submissions are validated before send.

### Run locally

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
app/
  page.tsx                 # Home
  about/page.tsx
  services/page.tsx
  services/[slug]/page.tsx # Service detail pages
  projects/page.tsx
  faq/page.tsx
  contact/page.tsx
  api/contact/route.ts     # Contact form API (Nodemailer)
  opengraph-image.tsx      # Dynamic OG image
  layout.tsx               # Root layout, metadata, JSON-LD
components/
  site-header.tsx
  site-footer.tsx
  contact-form.tsx
  whatsapp-fab.tsx
  ...
lib/
  site-data.ts             # Company info, services, nav, FAQ
public/
  logo.JPG
  Organisational_Profile SOLAR.pdf
```

Site copy and business data live in `lib/site-data.ts` for easy updates.

## Contact Form

Submissions are sent to `POST /api/contact` with:

- `fullName`, `phone`, `email`, `serviceInterest`, `details`

Configure SMTP in `.env.local` before testing email delivery in production or locally.

## Assets

- **Logo:** `public/logo.JPG`
- **Company profile (reference):** `public/Organisational_Profile SOLAR.pdf`

## Deployment

Deploy to any Node-compatible host (e.g. [Vercel](https://vercel.com)). Set the same environment variables in your hosting dashboard. Use your production domain for `NEXT_PUBLIC_SITE_URL`.

## License

See [LICENSE](LICENSE).
