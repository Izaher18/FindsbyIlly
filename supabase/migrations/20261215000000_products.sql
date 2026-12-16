begin;

-- Managed by an administrator in SQL, never by the editor client.
create table public.product_editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.product_editors enable row level security;
revoke all on public.product_editors from public, anon, authenticated;
grant select on public.product_editors to authenticated;

create policy "Read own editor membership" on public.product_editors
  for select to authenticated using (user_id = (select auth.uid()));

create table public.products (
  id text primary key check (btrim(id) <> ''),
  product jsonb not null,
  published boolean generated always as (product -> 'published' = 'true'::jsonb) stored not null,
  check (product @> jsonb_build_object('id', id)),
  check (jsonb_typeof(product -> 'published') = 'boolean'),
  check ((jsonb_typeof(product -> 'slug') = 'string' and btrim(product ->> 'slug') <> '') is true)
);
create unique index products_slug_key on public.products ((product ->> 'slug'));

alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update on public.products to authenticated;

create policy "Read published products" on public.products
  for select to anon, authenticated using (published);

-- The write grants above exclude DELETE. Editors also need SELECT on drafts for upserts.
create policy "Editors manage products" on public.products
  for all to authenticated
  using ((select auth.uid()) in (select user_id from public.product_editors))
  with check ((select auth.uid()) in (select user_id from public.product_editors));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

-- Public buckets serve downloads directly. Uploads use new names, never overwrites.
create policy "Editors add product photos" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'product-images'
    and (select auth.uid()) in (select user_id from public.product_editors)
  );

commit;
