import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { products } from "../src/data/products";
import { amazonDestination } from "../src/lib/affiliate";
import { site } from "../src/config/site";
import { getArticles, publicProducts } from "../src/lib/content";

// Run after `next build`. Inspect the actual HTML sent to crawlers without
// following any outbound links or generating attribution events.
const page = (name: string) => readFile(`.next/server/app/${name}.html`, "utf8");
async function verify() {
  const live = publicProducts(products);
  const sitemap = await readFile(".next/server/app/sitemap.xml.body", "utf8");
  const home = await page("index");
  let affiliateCount = 0;
  for (const p of live) {
    const html = await page(`products/${p.slug}`);
    const destination = amazonDestination(p)!;
    const anchor = html.match(
      /<a [^>]*href="https:\/\/(?:www\.amazon\.|amazon\.|amzn\.to\/|a\.co\/)[^>]+>/,
    )?.[0];
    assert.ok(anchor, `No primary shopping link on ${p.slug}`);
    assert.ok(anchor.includes(`href="${destination.href.replaceAll("&", "&amp;")}"`), p.slug);
    assert.ok(anchor.includes('target="_blank"'), p.slug);
    assert.equal(anchor.includes("sponsored"), destination.affiliate, p.slug);
    if (destination.affiliate) {
      affiliateCount++;
      assert.ok(html.includes(site.disclosure), p.slug);
    }
    assert.ok(sitemap.includes(`/products/${p.slug}</loc>`), p.slug);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical?.endsWith(`/products/${p.slug}`), `Check canonical for ${p.slug}`);
    const pin = html.match(/href="(https:\/\/www\.pinterest\.com\/pin\/create\/button\/\?[^"]+)"/)?.[1];
    assert.ok(pin, `Missing Pinterest link for ${p.slug}`);
    const params = new URL(pin.replaceAll("&amp;", "&")).searchParams;
    assert.equal(params.get("url"), canonical, p.slug);
    assert.equal(params.get("media"), new URL(p.pinterestImage || p.image, canonical).href, p.slug);
    if (p.pinterestImage?.startsWith("/images/pins/")) {
      const { width, height } = await sharp(`public${p.pinterestImage}`).metadata();
      assert.deepEqual([width, height], [1000, 1500], p.slug);
    }
    assert.ok(!html.includes("Demo product."), p.slug);
  }
  if (!affiliateCount && !process.env.SUPABASE_URL) {
    assert.ok(home.includes(site.independentNotice));
    assert.ok(!home.includes(site.disclosure));
    assert.ok(!(await page("affiliate-disclosure")).includes(site.disclosure));
  }
  const articles = getArticles().filter((a) => a.status === "published");
  assert.equal((sitemap.match(/\/guides\/[^<]+<\/loc>/g) || []).length, articles.length);
  console.log(
    `Verified built pages: ${live.length} local finds, ${affiliateCount} affiliate links, ${articles.length} published guides.`,
  );
}
void verify();
