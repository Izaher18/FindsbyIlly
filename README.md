# The Find Vault

Next.js App Router, TypeScript, Tailwind CSS, Motion and local fonts. No accounts, checkout, database or third-party service required for visitors. Use Node 22.20+ and npm.

## Run locally

1. `npm ci` on a fresh checkout.
2. `npm run dev` → `http://127.0.0.1:3000`. Development uses the webpack watcher for compatibility with restricted macOS environments. If using a different port, set `NEXT_PUBLIC_SITE_URL` to the preview origin for locally accurate links.
3. `npm test`, `npm run check` and `npm run lint` run content checks, TypeScript and ESLint.
4. `npm run build` then `npm start -- --hostname 127.0.0.1` previews the optimized production site. Stop the development server first or supply a different `--port`.
5. Run `npm run verify:release` after building. It checks the rendered local catalog, disclosure state, sitemap, Pinterest URLs and vertical artwork without following any retail links. This is not a live Amazon availability check.

Development shows the sourced catalog plus Markdown drafts. Set `PREVIEW_CONTENT=false` in `.env.local` and restart to preview only production content. `PREVIEW_DEMOS=true` optionally swaps in the old sample catalog during development. `next build` always excludes demo products and drafts. Files in a public repository, including draft Markdown, are not private.

## Before submitting the site to Amazon

The initial 40 selections have ordinary, untagged US Amazon links. **They cannot earn referral fees.** Each record in `src/data/catalog/{home,tech,travel,campus,gifts}.ts` contains a listing source and ASIN identified from public search results on December 15, 2026. Display names and shopping advice are editorial. The project does not scrape retailer pages, verify live availability or import Amazon photography. Search results can be stale. Open every link, confirm the variant and claims against the current listing, and remove unavailable or unsuitable products before submitting. The pictures are editorial illustrations, not exact replicas.

1. Review each guide at `/guides` in development. Only change `status: "draft"` to `status: "published"` after approval, and update the dates to the real dates. The public site can show the short buying and gifting notes before long-form pieces are approved. [Amazon US application guidance](https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM) suggests at least ten original posts and recent content, not just listings. Public hosting and a working contact address are still required for this launch.
2. Set the real contact address and production URL, review the policy pages and follow the deployment checklist below. Test from a signed-out device. Submit the **public website**, not the repo or localhost. Nothing in this project enrolls you or guarantees acceptance.
3. When you have your own Associates links, add `amazonUrl` to the corresponding record, leaving the original `source` untouched. Use [Amazon SiteStripe](https://affiliate-program.amazon.com/help/node/topic/GJMMT7G4C8K4Y3AY) for the exact variant. Each valid supplied affiliate URL takes precedence, is passed through unchanged and gets a visible disclosure and sponsored attributes. A valid ordinary listing remains the fallback. Footer and policy language switch when at least one published item has a usable affiliate link. Verify attribution and program requirements yourself, then rebuild and redeploy.

## Publish a product

Add a record to `products` in `src/data/products.ts`. No React or routing changes are needed. Example draft (replace the descriptive copy and provide your own authorized photo):

```ts
{
  id: "desk-101",
  slug: "folding-desk-tray",
  category: "desk-setups",
  name: "Folding Desk Tray",
  description: "A landing spot for the loose pieces on a shared desk.",
  longDescription: "Group charging adapters and pens so you can move them together when the desk needs to double as a dining table.",
  image: "/images/products/folding-desk-tray.webp",
  additionalImages: [],
  listingUrl: "",
  amazonUrl: "",
  asin: "",
  tags: ["organization", "workspace"],
  featured: false,
  published: false,
  dateAdded: "2026-12-15",
  highlights: ["Folding sides"],
  considerations: ["Measure the usable space between the raised edges."],
  bestFor: "A desk used for more than one purpose.",
  collections: ["minimalist-desk", "small-apartment"]
}
```

- Use a stable, unique ID (001–040 are reserved for demos) and lowercase kebab-case slug. IDs power saved finds, guide embeds and hero shopping points. Use slugs from `src/data/categories.ts` and `src/data/collections.ts`. Multiple collections are supported.
- Store authorized, accurate product photos in `public/images/products/` or the optional Supabase bucket. Use WebP, ideally square for cards. Never publish the illustrative catalog as genuine listings. Review factual descriptions against the product. Avoid pricing, availability, ratings, invented testing claims and copied Amazon images.
- Paste a **genuine Amazon Associates URL** exactly as issued into `amazonUrl`. Leave it empty until available. The site accepts HTTPS Amazon links on the listed marketplaces with a `tag` parameter and recognized short-link shapes. `src/lib/affiliate.ts` checks syntax, not destination, ownership or commission eligibility. Verify those manually. The tracking ID setting is for reference/reporting; it never modifies a URL. No redirect service is used.
- For an ordinary US product link fill `listingUrl` with `https://www.amazon.com/dp/` followed by the verified ten-character `asin`. The ASIN must match. For the launch records the clean destination is derived from the verified source and ASIN. Product JSON-LD excludes illustrations and does not invent offers or reviews.
- Set `published: true` only after review. Without either a valid public listing or an affiliate link, the item is excluded. Missing local images, duplicate IDs or slugs and malformed records fail validation. For the first 40 selections, change names, copy and links in the catalog modules and edit paths, category, collections and featured status in `src/data/catalog/placement.ts`. Preserve IDs referenced by guides. Rebuild after edits. Update `heroFinds` in `src/config/site.ts` only for suitable recommendations. Unmatched pins disappear.
- To unpublish, change `published` to false or remove the record and redeploy. Remove obsolete article references and stored assets separately. Saved IDs are local to each visitor's browser.

## Publish a guide

Add one `.md` file in `src/content/articles`. Copy an existing draft's YAML front matter, quoting dates and string IDs. Use a unique slug, `status: "draft"`, real author or publication name, dates, `category`, `description`, local `image`, `imageAlt`, `seoTitle`, `seoDescription`, `relatedProducts` (IDs) and `relatedArticles` (slugs). The title becomes the H1; use `## Heading` lines for the table of contents. Reading time is calculated. Use `category: "gifts"` or `giftGuide: true` for `/gift-guides`.

To embed a product, put `[[product:desk-101]]` on its own line with blank lines around it. Use this component, not manually linked affiliate text. Missing and unpublished products disappear in production. Related products not already embedded appear below the guide. Raw HTML is disabled.

The twelve drafts already reference the real `find-…` product IDs. Check each placement, related slugs, artwork, byline and dates before publishing. Publication is controlled by status, not scheduling.

Products and articles support optional `pinterestTitle`, `pinterestDescription` and `pinterestImage`. Supply a local path to an approved 1000 × 1500 image or a configured storage URL. Otherwise the primary image is used. Pinterest Save links send the canonical **site page**, description and media URL to Pinterest. Public HTTPS pages and images are needed for Pinterest to fetch them; localhost is only for checking the generated link.

The initial illustrated finds have individual vertical JPEGs in `public/images/pins`. Edit the two headline lines in `src/data/catalog/pins.ts` and run `npm run pins` when changing the headline, artwork or category. Adding an authorized `image` override to an original find also switches its Pinterest image to that new photo. No content is posted automatically.

## Configuration and launch

Use `.env.example` as a template, with defaults and branding in `src/config/site.ts`. Never put private keys, passwords or API secrets in `NEXT_PUBLIC_*` variables. Local content is the default. For optional authenticated editor uploads and catalog management see [Supabase setup](supabase/README.md). `src/lib/content.ts` merges both sources at build time and is the integration boundary for a future CMS or approved Amazon data API. No scraping or live price data.

1. Set the real site origin, working contact address and actual Pinterest profile. `hello@thefindvault.com` is an **unverified placeholder**, not a provisioned mailbox. Without a Pinterest profile the promotion offers to save the home edit instead of linking to an assumed account. Before using affiliate links, verify account access, participating marketplaces, permitted linking methods, site registration, disclosure and image permissions against current program terms.
2. Review [image sources](ASSETS.md). The privacy policy and terms in `src/app/[info]/page.tsx` are **drafts requiring legal review before launch**. Update them for your actual business, jurisdiction, providers, data retention, advertising, contact and consent practices.
3. Analytics is off by default. Only set `NEXT_PUBLIC_GA_ID` after implementing any required consent handling. The optional Google tag can report page and event information to Google; review automatic measurement, URL query collection and retention. `src/lib/analytics.ts` sends content identifiers for views, saves and outbound actions. Use Amazon Associates reports for actual attributed purchases.
4. On Vercel import the project with the Next.js preset and npm lockfile, use `npm run build`, and leave output settings at defaults. Set environment variables **before** building. For production use an absolute HTTPS `NEXT_PUBLIC_SITE_URL` without a path, and disable the noindex override. If not set, Vercel's production domain is used when available. Vercel previews, non-HTTPS, development and explicit noindex builds disallow indexing.
5. Set the Pinterest and Google verification values (the `content` strings only), then verify ownership in Pinterest and Search Console. Check `/robots.txt`, `/sitemap.xml`, real affiliate destinations, article embeds, canonical links and a real Pinterest Save on the deployed domain. Configure analytics and reporting only in accounts you control. Redeploy on content or environment changes.
