import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import { demoProducts } from "@/data/demo/products";
import { launchFinds, products } from "@/data/products";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { productSchema, articleSchema } from "@/lib/schema";
import { byCollection, publicProducts } from "@/lib/content";
import { filterProducts, searchIndex, matches } from "@/lib/search";
import { amazonDestination, isAmazonLink, isPublicListing } from "@/lib/affiliate";
import sitemap from "@/app/sitemap";

test("sourced finds have distinct US listing evidence, editorial copy and local artwork", () => {
  assert.equal(launchFinds.length, 40);
  assert.equal(new Set(launchFinds.map((p) => p.asin)).size, launchFinds.length);
  for (const record of launchFinds) {
    assert.ok(isPublicListing(record.source, record.asin), record.name);
    const p = products.find((product) => product.id === `find-${record.slot}`)!;
    assert.equal(p.asin, record.asin);
    assert.ok(isPublicListing(p.listingUrl!, p.asin));
    assert.ok(p.description && p.longDescription && p.considerations.length && p.highlights.length);
    if (p.illustration) assert.ok(existsSync(`public${p.image}`));
    if (p.published && !p.amazonUrl) {
      assert.deepEqual(amazonDestination(p), { href: p.listingUrl, affiliate: false });
    }
  }
  const live = publicProducts(products);
  assert.equal(new Set(live.map((p) => p.slug)).size, live.length);
  for (const category of categories)
    assert.ok(
      live.some((p) => p.category === category.slug),
      category.slug,
    );
  for (const collection of collections)
    assert.ok(byCollection(live, collection.slug).length, collection.slug);
});

test("listing-only routing rejects mismatched variants, queries, non-Amazon links and drafts", () => {
  const p = { ...products[0], published: true, amazonUrl: "" };
  const original = p.listingUrl!;
  assert.equal(amazonDestination({ ...p, published: false }), null);
  assert.equal(amazonDestination({ ...p, asin: products[1].asin }), null);
  for (const listingUrl of [
    `${original}?ref=other`,
    original.replace("amazon.com", "example.com"),
    "",
    `${original}/extra`,
  ]) {
    assert.equal(amazonDestination({ ...p, listingUrl }), null);
  }
  assert.equal(amazonDestination({ ...p, amazonUrl: "bad link" })?.href, original);
});

test("demo coverage, publication flags and local images", () => {
  assert.ok(demoProducts.length >= 36);
  assert.equal(demoProducts.filter((p) => p.featured).length, 8);
  assert.equal(new Set(demoProducts.map((p) => p.slug)).size, demoProducts.length);
  assert.equal(new Set(demoProducts.map((p) => p.id)).size, demoProducts.length);
  for (const p of demoProducts) {
    productSchema.parse(p);
    assert.ok(existsSync(`public${p.image}`));
    assert.equal(p.amazonUrl, "");
    assert.equal(p.published, false);
  }
  for (const c of categories) assert.ok(demoProducts.some((p) => p.category === c.slug));
  for (const c of collections) assert.ok(byCollection(demoProducts, c.slug).length);
});

test("missing or unsuitable destinations cannot publish", () => {
  for (const input of ["", "not a URL", "https://example.com/", "https://www.amazon.com/"]) {
    assert.equal(isAmazonLink(input), false);
    assert.deepEqual(publicProducts([{ ...demoProducts[0], published: true, amazonUrl: input }]), []);
  }
  assert.deepEqual(publicProducts(demoProducts), []);
});

test("filter predicates compose, sort by name and leave original order intact", () => {
  const results = filterProducts(demoProducts, "stand", "laptop", "az", "desk-setups");
  assert.deepEqual(
    results.map((p) => p.id),
    ["001"],
  );
  const alpha = filterProducts(demoProducts, "", "", "az", "");
  assert.ok(alpha.every((p, i) => i === 0 || alpha[i - 1].name.localeCompare(p.name, "en") <= 0));
  const newest = filterProducts(demoProducts, "", "", "newest", "");
  assert.ok(newest.every((p, i) => i === 0 || newest[i - 1].dateAdded >= p.dateAdded));
  assert.equal(demoProducts[0].id, "001");
  assert.ok(matches("Desk Setups & Productivity", "SETUPS desk"));
  assert.ok(
    searchIndex(demoProducts, []).some((i) => i.kind === "Category" && matches(i.text, "tech gadgets")),
  );
});

test("Markdown metadata, reading length, images and guide references", () => {
  const dir = "src/content/articles";
  const files = readdirSync(dir).filter((f) => f.endsWith(".md"));
  assert.ok(files.length >= 12);
  const guides = files.map((file) => {
    const { data, content } = matter(readFileSync(`${dir}/${file}`, "utf8"));
    const meta = articleSchema.parse(data);
    const references = [
      ...meta.relatedProducts,
      ...Array.from(content.matchAll(/\[\[product:([^\]]+)\]\]/g), (m) => m[1]),
    ];
    for (const id of references)
      assert.ok(
        products.some((p) => p.id === id),
        `${file}: missing ${id}`,
      );
    if (meta.image.startsWith("/")) assert.ok(existsSync(`public${meta.image}`), file);
    assert.match(content, /^## /m);
    const words = content.trim().split(/\s+/).length;
    if (meta.author === "The Find Vault" && meta.date.startsWith("2026-12-1")) {
      assert.ok(words >= 700 && words <= 1200, `${file}: ${words} words`);
    }
    return meta;
  });
  for (const g of guides)
    for (const slug of g.relatedArticles)
      assert.ok(
        guides.some((a) => a.slug === slug),
        slug,
      );
});

test("the sitemap never advertises private utility pages, drafts or demos", async () => {
  const entries = await sitemap();
  const paths = entries.map((x) => new URL(x.url).pathname);
  assert.ok(paths.includes("/categories/desk-setups"));
  assert.ok(!paths.includes("/saved") && !paths.includes("/search"));
  for (const p of publicProducts(products)) assert.ok(paths.includes(`/products/${p.slug}`), p.slug);
  for (const path of paths) {
    if (path.startsWith("/guides/")) {
      const slug = path.split("/").pop();
      const meta = readdirSync("src/content/articles")
        .filter((f) => f.endsWith(".md"))
        .map((f) => matter(readFileSync(`src/content/articles/${f}`, "utf8")).data)
        .find((g) => g.slug === slug);
      assert.equal(meta?.status, "published");
    }
    assert.equal(
      entries
        .find((e) => new URL(e.url).pathname === path)
        ?.images?.some((img) => /\/products\/0\d\d\.webp$/.test(img)) ?? false,
      false,
    );
  }
});
