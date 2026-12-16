import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { categories, categoryFor, cover } from "@/data/categories";
import { collections } from "@/data/collections";
import type { Article } from "@/lib/content";
import { Photo } from "./ui/photo";

export function SectionTitle({
  title,
  href,
  label = "View all",
}: {
  title: string;
  href?: string;
  label?: string;
}) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {href && (
        <Link className="text-link" href={href}>
          {label}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}

export function Intro({
  title,
  description,
  kicker,
}: {
  title: string;
  description: string;
  kicker?: string;
}) {
  return (
    <div className="intro">
      {kicker && <div className="eyebrow mb-4">{kicker}</div>}
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function Empty({
  children,
  href = "/categories",
  label = "Explore categories",
}: {
  children: React.ReactNode;
  href?: string;
  label?: string;
}) {
  return (
    <div className="empty">
      <p>{children}</p>
      <Link className="text-link mt-4" href={href}>
        {label}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

export function CollectionGrid() {
  return (
    <div className="editorial-grid">
      {collections.map((c) => {
        const path = `/collections/${c.slug}`;
        return (
          <article key={path}>
            <Photo
              className="aspect-[1.4]"
              data={{ path, title: c.name, description: c.description, image: cover(c.cover) }}
              alt={categories.find((cat) => cat.slug === c.cover)?.alt || c.name}
              sizes="(max-width:640px) 93vw, (max-width:960px) 46vw, 31vw"
            />
            <h3>
              <Link className="flex justify-between gap-2" href={path}>
                {c.name}
                <ArrowUpRight size={20} className="mt-1 shrink-0" />
              </Link>
            </h3>
          </article>
        );
      })}
    </div>
  );
}

export function Guides({ articles }: { articles: Article[] }) {
  if (!articles.length)
    return <Empty>New guides are in the works. Explore our categories in the meantime.</Empty>;
  return (
    <div className="editorial-grid">
      {articles.map((a) => {
        const path = `/guides/${a.slug}`;
        return (
          <article key={path}>
            <Photo
              className="aspect-[1.48]"
              data={{
                path,
                title: a.title,
                image: a.image,
                description: a.description,
                pinterestImage: a.pinterestImage,
                pinterestDescription: a.pinterestDescription,
                pinterestTitle: a.pinterestTitle,
              }}
              alt={a.imageAlt || a.title}
              sizes="(max-width:640px) 92vw, (max-width:960px) 45vw, 30vw"
            />
            <div className="mt-5 flex items-center justify-between gap-2">
              <Link className="eyebrow" href={`/categories/${a.category}`}>
                {categoryFor(a.category)?.name}
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Clock3 size={14} />
                {a.minutes} min read
              </span>
            </div>
            <h3>
              <Link href={path}>{a.title}</Link>
            </h3>
            <p className="mt-3 text-sm text-muted">{a.description}</p>
          </article>
        );
      })}
    </div>
  );
}
