# EDITH website

This Next.js site introduces EDITH to maintenance, field service and safety teams. It runs independently of the EDITH workspace and Android app. The public product examples use illustrations and sample records. They never call a model or fetch plant data.

## Run locally

Use Node.js 24 for the built-in TypeScript route tests.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). The pages and overview video work without credentials.

## Demo requests

1. In the Supabase project you want to use for website enquiries, run the **Website demo enquiries** block in [supabase/schema.sql](supabase/schema.sql). The earlier waitlist table is independent and can stay in place.
2. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` on the server. For local development, use `.env.local`. See [.env.example](.env.example) for the variable names. Keep the secret out of public variables and source control.
3. Verify a demo enquiry in a test environment. Successful requests appear in `public.edith_demo_requests` in the Supabase Table Editor. The team can use the contact details there to arrange the demo. The form does not reserve a calendar slot or automatically send email.
4. If storage cannot confirm a submission, the form preserves the fields and offers a prefilled email draft to info@kaydaar.in. The visitor must send the draft from their email app.

The original `/api/follow` endpoint still accepts legacy waitlist submissions. Only `/api/demo` handles business enquiries.

## Release checks

```sh
npm run lint
npm test
npm run build
npm run start
```

The request tests stub the storage service and require no credentials. Check the mobile menu, product tabs, sample evidence, video, keyboard focus and form fallback on the preview.

## Hosting

Use Vercel’s Next.js preset with this folder as the project root. Set the two storage variables for each environment where demo enquiries should be saved. Set `SITE_URL` to the final marketing domain including https before building. Canonical links, social previews, the sitemap and robots file otherwise use the Vercel project production hostname, falling back to localhost outside Vercel.

Confirm permission to name UltraTech Cement’s APCW plant publicly before launch. The deployment line lives in [components/Solutions.tsx](components/Solutions.tsx). For a new customer workspace hostname update the login and app policy links in [data/siteConfig.ts](data/siteConfig.ts).

## Editing

- [app/page.tsx](app/page.tsx) contains the page layout, process, company and contact sections.
- [components/Hero.tsx](components/Hero.tsx), [components/Solutions.tsx](components/Solutions.tsx) and [components/Platform.tsx](components/Platform.tsx) contain the interactive sections.
- [public/field](public/field) contains compressed product scenes, real app screenshots with sample data and a 26-second silent overview. Keep the captions, transcript and descriptions in sync with video edits.
- [app/privacy/page.tsx](app/privacy/page.tsx) describes website enquiries. Workspace privacy and account deletion use the separate EDITH app pages.
- The original prototype media is preserved in `archive/prototype`. Both `archive` and `tmp` are excluded from Vercel uploads.
