"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { categoryFor } from "@/data/categories";
import type { Product } from "@/data/products";
import { track } from "@/lib/analytics";
import { amazonDestination, earnsCommission } from "@/lib/affiliate";
import { Favorite } from "./favorites";
import { Photo } from "../ui/photo";

export function Amazon({ product: p, compact = false }: { product: Product; compact?: boolean }) {
  const destination = amazonDestination(p);
  const label = (
    <>
      View on Amazon <ArrowUpRight size={16} />
    </>
  );
  const style = compact ? "amazon-link" : "btn primary";
  if (!destination)
    return (
      <button disabled className={style} title="No published listing">
        {label}
      </button>
    );
  return (
    <a
      className={style}
      target="_blank"
      rel={destination.affiliate ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
      href={destination.href}
      onClick={() => track("amazon_click", p.id)}
    >
      {label}
    </a>
  );
}

export function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const path = `/products/${p.slug}`;
  return (
    <article className="product-card">
      <div className="relative">
        <Photo
          className="aspect-square"
          priority={priority}
          data={{ ...p, title: p.name, path }}
          alt={p.illustration ? `Editorial illustration for ${p.name}` : p.name}
          sizes="(max-width:760px) 46vw, (max-width:1100px) 31vw, 23vw"
        />
        <Favorite id={p.id} name={p.name} />
      </div>
      <Link href={`/categories/${p.category}`} className="eyebrow mt-5">
        {categoryFor(p.category)?.name}
      </Link>
      <h3 className="mt-2 mb-2">
        <Link href={path}>{p.name}</Link>
      </h3>
      <p className="mb-4 grow text-sm text-muted">{p.description}</p>
      <div className="card-actions">
        <Link href={path}>View Details</Link>
        <Amazon product={p} compact />
      </div>
      {earnsCommission(p) && <small className="fine-print">{site.disclosure}</small>}
    </article>
  );
}

export function Grid({ products, aboveFold = false }: { products: Product[]; aboveFold?: boolean }) {
  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={aboveFold && i === 0} />
      ))}
    </div>
  );
}
