# Erin · Palae Thwe

A Swiss-style design portfolio built with the Next.js App Router, React, TypeScript and pnpm. The project contains 29 statically generated pages, including 19 case studies and 145 locally hosted WebP originals.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpalaethwe119-prog%2Ferin-portfolio%2Ftree%2Fnextjs-portfolio%2Fnext-portfolio&project-name=erin-swiss-portfolio&repository-name=erin-swiss-portfolio)

## Deploy

The button uses only the next-portfolio subdirectory on the nextjs-portfolio branch. Sign in, choose a new repository and confirm deployment. No environment variables, API keys, database or external file hosting are required.

To connect the existing GitHub repository instead, import palaethwe119-prog/erin-portfolio in Vercel, select nextjs-portfolio as the production branch and next-portfolio as the root directory. Select Next.js and Node.js 22.x. Leave output directory at the framework default. The included vercel.json uses a frozen pnpm install and the production build with integrity checks. Keep the current production project separate until the preview has been reviewed.

## Local development

Use Node.js 22 and Corepack. Run commands from the directory containing this README.

    corepack enable
    pnpm install --frozen-lockfile
    pnpm dev

Open http://localhost:3000. Stop development with Ctrl+C before running a production build.

    pnpm check
    pnpm typecheck
    pnpm build
    pnpm run verify:build
    pnpm start

The build checks image hashes before compiling. After local compilation, run `pnpm run verify:build` to check the static page manifest and local links. The production server runs at http://localhost:3000 by default.

## Architecture

- app/page.tsx renders Home. app/[slug]/page.tsx prebuilds the other 28 routes and rejects unknown slugs.
- components/shared.tsx contains shared navigation, cards and the footer. components/pages.tsx handles editorial pages. components/project.tsx lays out each case study.
- components/controls.tsx isolates browser interactions from server-rendered content. Keyboard arrows and swipes control galleries. Escape closes the artwork dialog.
- app/globals.css preserves the Swiss grid and reduced-motion styles. No styling framework or animation runtime is needed.
- lib/content.json holds project copy, source dimensions, crop coordinates and the ordered media catalog. Preserve the media order because artwork references are numeric. lib/portfolio.ts defines category order, cover images and metadata.
- public/art contains original WebP files. Next Image generates responsive derivatives. The fullscreen viewer requests the original. lib/artwork.json records the Git blob ID of each file. Update the manifest deliberately when replacing an image.
- next.config.ts redirects legacy .html links to clean URLs.

## Migration goal and release checks

Preserve the complete Swiss portfolio while making this directory independently deployable from a fresh clone with pnpm. A release must pass the following checks.

1. Install from pnpm-lock.yaml without modifying it.
2. Validate 29 page records, all 145 WebP files and the production route manifest.
3. Check desktop and mobile navigation, 19 projects across four filters, image controls, project links, reduced motion and the contact form.
4. Confirm old HTML links redirect and an unknown path returns 404.
5. Confirm the Vercel preview loads the portrait and project images before promoting it.

## Contact behavior

The form opens the visitor's email application. It does not send messages through a server. The inherited footer displays PALAETHWE@119GMAIL.COM. The contact link uses palaethwe119@gmail.com as in the original site. Verify the preferred spelling before public launch. Google Drive and YouTube links depend on the original sharing settings.