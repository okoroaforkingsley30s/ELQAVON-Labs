# ELQAVON Corporate Website

The official corporate website for Elqavon Technologies Limited.

ELQAVON develops secure enterprise software, intelligent business systems,
fintech infrastructure, AI-enabled solutions and integrated digital platforms.

## Current stack

- React
- Vite
- Supabase
- Local Docker
- TailwindCSS
- Shadcn UI

## First local installation (CMD)

Open CMD in the project root and run:

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File ".\Install-Elqavon-Local-Supabase.ps1" -ProjectPath "%CD%"
```

Then start the website:

```cmd
npm run dev
```

On later runs, you can double-click `Start-Elqavon-Local.cmd`.

## Local services

Run the following command to display the local API, Studio, database and
Mailpit addresses:

```cmd
npx supabase status
```

The installer writes the local API URL and anonymous key to `.env.local`
automatically.

## Authentication

On a fresh local database, the first account created at `/register` receives
the bootstrap admin role. Later accounts are regular users until an admin
promotes them. Review the local bootstrap and database policies before
internet deployment.

## Database

The local schema is stored in
`supabase/migrations/202607290001_initial_schema.sql`.

To rebuild local data:

```cmd
npm run db:reset
```

To stop local services:

```cmd
npm run supabase:stop
```

## Brand configuration

Shared company names, messaging, contact details, product names and official
colours are maintained in:

```text
src/config/brand.js
```

Import `BRAND` from that file instead of hardcoding shared public branding in
components or pages.

## Premium visual assets

Official logo variants are stored in `public/assets/brand`. The source logo is
preserved, with optimized full-mark, symbol, favicon and social-sharing
variants for the website.

The homepage motion system uses optimized WebP slides together with WebM and
MP4 video formats. An animated GIF is retained as a compatibility fallback.
These files are stored in `public/assets/media`.

The hero slider and motion video include manual pause controls and respect the
visitor's reduced-motion preference.

## SEO and production build

Run `npm run build` and deploy the complete `dist` directory. The build copies
`public/robots.txt` and `public/sitemap.xml` and creates static HTML entry
pages for public routes and noindex app shells for the known account and admin
routes. `vercel.json` sets the build command, output directory and trailing
slash policy. These exact route files support direct visits and refreshes; no
catch-all rewrite is configured, so unknown paths can return a real 404. Do not
rewrite `/robots.txt` or `/sitemap.xml` to the application shell.

After deployment, verify `/sitemap.xml`, `/robots.txt`, and each public route
over HTTPS before submitting `https://elqavon.space/sitemap.xml` in Google
Search Console.

Vercel Preview builds detect `VERCEL_ENV=preview`, emit `noindex, nofollow`
metadata in every generated public page, and omit the sitemap reference from
`robots.txt` while allowing crawlers to read that directive. Client-side
navigation keeps preview pages noindex through `VITE_VERCEL_ENV=preview`.
Production builds retain indexable metadata and public robots rules. Ensure
Vercel's **Automatically expose System Environment Variables** setting is
enabled so both build environment values are available. Public page canonicals
always point to `https://elqavon.space`.
