# Optional Supabase catalog

No setup is required for the file-based catalog. If either `SUPABASE_URL` or
`SUPABASE_PUBLISHABLE_KEY` is missing, `remoteProducts()` returns `[]` without
contacting Supabase. With both set, the build fetches only published products
as an anonymous client. A read error fails the build instead of silently dropping
remote products.

## One-time setup

1. Use a fresh Supabase project with Auth, Storage and the Data API enabled.
   Run [the migration](migrations/20261215000000_products.sql) once in the SQL
   editor. It creates `products`, `product_editors`, and the public
   `product-images` bucket. In an existing project, check for conflicting
   names and broader Storage policies first: permissive policies are additive.
2. Create a confirmed email/password account in **Authentication → Users**.
   Copy its user ID. As an administrator, replace the placeholder and run:

   ```sql
   insert into public.product_editors (user_id) values ('<editor-uuid>');
   ```

   Signing in alone does not grant editing rights. To revoke them, run
   `delete from public.product_editors where user_id = '<editor-uuid>';`.
3. Set `SUPABASE_URL` (the HTTPS project origin) and `SUPABASE_PUBLISHABLE_KEY`
   in the build environment. Use only a publishable key, never a secret or
   service-role key. The site does not need editor credentials.

## Upload and publish

Run from the repository root. Export both project variables above plus
`SUPABASE_EDITOR_EMAIL` and `SUPABASE_EDITOR_PASSWORD` in a trusted editor
shell. `tsx` does not automatically load Next's `.env.local`. Keep editor
credentials out of source control, browser variables and deployment settings.

```sh
npx tsx scripts/editor.ts upload ./photo.webp
npx tsx scripts/editor.ts upsert ./product.json
```

1. Upload one JPEG, PNG, WebP or AVIF at a time (5 MiB maximum). The command
   prints a public URL. Each upload creates a new object; even photos for
   drafts are **public immediately**. Remove private metadata before uploading.
2. Paste the URL into `image`, `additionalImages` or `pinterestImage` in a
   single JSON object matching [the product schema](../src/lib/schema.ts).
   Use a permanent string ID outside `001`–`040` and a unique slug. Avoid
   collisions with local products: the build merges records, not overrides.
3. `upsert` validates the full object and replaces the record with that ID.
   Use `"published": false` for a draft. For publication, supply a valid
   Amazon link and original artwork, set `"published": true`, and upsert again.
   The entire published object becomes readable via the Data API immediately.
4. Rebuild and redeploy the static site after any publication change, including
   unpublishing. Setting `published` to `false` does not remove public photos;
   an administrator can remove unused objects in Storage.
