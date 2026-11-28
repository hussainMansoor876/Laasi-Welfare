# Lasi Welfare Foundation Trust — Website

Next.js 15 + Tailwind CSS website (English / اردو) for Lasi Welfare Foundation Trust.
Union Sadar: **Faisal Umar**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. **Add New → Project** → select this repository → **Deploy**.
   Vercel detects Next.js automatically; no settings needed.
3. Every push to the selected branch redeploys the site.

## Where to edit content

| What | File |
|------|------|
| All text (English + Urdu), bank/account details | `lib/content.ts` |
| Phone, WhatsApp, email, social links | `lib/content.ts` → `contact` |
| Union Sadar photo | `public/images/faisal-umar.webp` |
| Logo (placeholder) | `components/Logo.tsx` |
| Colors | `app/globals.css` → `@theme` |

## Pages (Phase 1)

`/` Home · `/about` · `/team` · `/programs` · `/projects` · `/gallery` · `/news` · `/membership` · `/apply` · `/donate` · `/contact`

Forms (membership, help application, donation details) open WhatsApp with a pre-filled message to the number in `lib/content.ts` → `contact.whatsapp`. Form text is in `lib/formsContent.ts`.

Gallery/project photos: put files in `public/images/gallery/` and set `src` / `image` in `lib/content.ts`.

See `PLAN.md` for the full roadmap.
