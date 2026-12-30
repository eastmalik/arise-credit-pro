# Arise Credit Pro website — working notes for Claude

Target live site: https://www.arisecreditpro.com (GitHub Pages, deployed from
`main`). See README.md for the stack, deploy workflow, required files and DNS.

## Owner

- The owner is not a developer: explain things in plain language, no jargon.

## How the business runs (owner's system)

- Site path: "Schedule Your Free Strategy Session" / "Get Started with the
  Starter Package" → GoHighLevel form → GoHighLevel calendar → automated
  pipeline. Keep this path; the site doesn't take payment.
- Contract signing and billing happen after the call, outside the site:
  billing runs through Authorize.net (invoice and/or recurring subscription).
- Billing timing (owner's Dec 2026 copy, replaces the earlier "don't state
  it" rule): "Billed after each monthly round is completed · Cancel anytime"
  and "You pay Arise Credit Pro only after each round's work is completed."
  Keep the site matching that.
- Arise is Level 1 of the 7Band map; Levels 2–3 go to East Consulting LLC.
  There is a higher-level system behind all the sites; ask the owner before
  restructuring funnels.

## Current site (Dec 2026 copy update)

- Home follows the owner's "Complete Website Copy & Strategic Funnel
  Blueprint": gold announcement bar, hero, "Does This Sound Like You?" cards,
  Level 1 Credit Shield Roadmap (4 steps), pricing, FAQ, booking band.
  Colors: dark slate #111111, metallic gold #D4AF37, white. CTAs at least
  48px tall; everything stacks to one column on phones.
- Home "Packages" section (id `pricing`, nav label "Packages") and /store
  show only the owner's Starter flyer from Canva (design DAHe33Of1G8, page 1)
  as an image, `manus-storage/arise-starter-flyer.png`, with a Book Your Free
  Credit Review button under it (`client/src/components/PackageFlyers.tsx`).
  Owner's choices (Dec 2026): no package prices anywhere on Home or /store
  (including the billing FAQ), no Bronze flyer, and the flyer's own "Book your
  free credit review" box is cut out of the website copy because the page has
  its own button. If the flyer changes in Canva, re-export page 1 at 1080 px
  wide and cut that box out again. The old $100 Starter card was removed; its
  offer details still live in `client/src/lib/arise.ts`.
- `/starter` is the owner's own Starter Package landing page (3D scroll
  animation, black & gold), kept as a standalone file:
  `client/public/starter/index.html`. Keep its look and animation; only the
  booking button (→ GoHighLevel form), Meta Pixel and clickjacking guard were
  added.
- `/bronze` is the matching Bronze Package page (`client/public/bronze/index.html`),
  built from the Starter page with the Bronze service agreement's details.
- `/restore-rebuild` ($350) and `/full-program` ($660) are built the same way
  from their service agreements. None of these pages shows a price.
- None of these pages is linked from the main site (owner's choice); the owner shares
  the links directly.
- Client Login Portal button (nav, hero, portal band) goes to ScoreXer.
- Do-it-yourself book: the $27 "Fix Your File" guide was retired (Dec 2026;
  owner turned off the GoHighLevel payment link and the "$27 Guide" workflow).
  The owner's book "The M.A.P. Game" (paperback + Kindle) is live on Amazon:
  https://www.amazon.com/dp/B0HY1JKYTL (BOOK_AMAZON_URL in `client/src/pages/Store.tsx`; also the
  line under the home page packages). The /bronze, /restore-rebuild and
  /full-program pages call their ebook "The M.A.P. Game ebook". The old PDF
  (`manus-storage/fix-your-file_*.pdf`) stays up for past buyers until the
  owner says to remove it.
- Guarantee-style lines from the owner's copy were reworded (e.g. "Turn
  Damaged Credit Into Financial Freedom" → "Challenge Credit Report Errors.
  Build Toward Financial Freedom."; "once your file is restored" → "once your
  rounds are complete"). Keep that wording.
- No testimonials: the copy's sample testimonials (Marcus T., Elena R.,
  David K.) are not real clients. Add real reviews only with the clients'
  written permission.

## Before merging any change

- `pnpm check` and `pnpm build` must pass.
- Look at the affected pages in a browser at desktop and phone width
  (no JavaScript errors, no sideways scroll on phones).

## Rules

- Every image or file the site shows lives in `client/public/manus-storage/`
  (historical folder name). Never link to images hosted on another platform.
- The lead form is GoHighLevel's own hosted form. Never replace it with a
  form the site processes itself (GitHub Pages can't receive submissions),
  and never collect SSNs, dates of birth or full credit details on this site.
- Credit repair marketing is regulated (Credit Repair Organizations Act):
  flag anything that reads as a guarantee of results or specific score
  increases instead of quietly leaving or adding it.
- Free GitHub Pages requires the repository to be public.
- Never advise changing Hostinger email DNS records (MX, hostingermail,
  mailgun, leadconnectorhq, autodiscover, autoconfig, DKIM, SPF, DMARC).
- Don't add GitHub's four A records at Hostinger if an ALIAS record for `@`
  is available — use `ALIAS @ -> eastmalik.github.io`.
