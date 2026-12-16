"use client";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import type { Product } from "@/data/products";
import { filterProducts } from "@/lib/search";
import { Grid } from "./cards";
import { useSaved } from "./favorites";
import { Empty } from "../editorial";

export function Catalog({ products, all = false }: { products: Product[]; all?: boolean }) {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const tag = params.get("tag") || "";
  const sort = params.get("sort") === "az" ? "az" : "newest";
  const category = all ? params.get("category") || "" : "";
  const page = Math.max(1, Math.floor(Number(params.get("page")) || 1));
  const tags = [...new Set(products.flatMap((p) => p.tags))].sort();
  const result = filterProducts(products, q, tag, sort, category);
  const shown = result.slice(0, 12 * page);

  function update(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (key !== "page") next.delete("page");
    if (value) next.set(key, value);
    else next.delete(key);
    window.history.replaceState(null, "", `${location.pathname}${next.size ? `?${next}` : ""}`);
  }
  if (!products.length)
    return <Empty>Our next edit is still taking shape. Check back for new finds.</Empty>;
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-3 text-sm">
        <div className="flex min-w-52 grow items-center gap-3 rounded-md border border-line bg-white px-4">
          <Search size={18} />
          <input
            className="h-12 min-w-0 grow"
            aria-label="Search products"
            placeholder="Search finds"
            value={q}
            onChange={(e) => update("q", e.target.value)}
          />
          {q && (
            <button aria-label="Clear search" onClick={() => update("q", "")}>
              <X size={17} />
            </button>
          )}
        </div>
        {all && (
          <select
            className="filter"
            aria-label="Category"
            value={category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        )}
        <select
          className="filter"
          aria-label="Tag"
          value={tag}
          onChange={(e) => update("tag", e.target.value)}
        >
          <option value="">All tags</option>
          {tags.map((t) => (
            <option value={t} key={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          className="filter"
          aria-label="Sort by"
          value={sort}
          onChange={(e) => update("sort", e.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="az">Name: A–Z</option>
        </select>
      </div>
      <div className="mb-6 flex items-center justify-between gap-3 text-sm text-muted">
        <span role="status">
          {result.length} {result.length === 1 ? "find" : "finds"}
        </span>
        {(q || tag || category || sort === "az") && (
          <button
            className="underline underline-offset-4"
            onClick={() => history.replaceState(null, "", location.pathname)}
          >
            Reset filters
          </button>
        )}
      </div>
      {shown.length ? (
        <Grid products={shown} aboveFold />
      ) : (
        <p className="empty">No finds match. Try a different tag or clear your filters.</p>
      )}
      {result.length > shown.length && (
        <div className="mt-12 text-center">
          <button className="btn outline-btn" onClick={() => update("page", String(page + 1))}>
            Load more finds
          </button>
        </div>
      )}
    </>
  );
}

export function Saved({ products }: { products: Product[] }) {
  const ids = useSaved();
  const items = products.filter((p) => ids.includes(p.id));
  return items.length ? (
    <Grid products={items} aboveFold />
  ) : (
    <Empty href="/shop" label="Browse finds">
      No saved finds yet. Tap the heart on a product to keep it here.
    </Empty>
  );
}
