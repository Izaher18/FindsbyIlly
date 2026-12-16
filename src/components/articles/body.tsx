import Link from "next/link";
import Image from "next/image";
import Markdown from "react-markdown";
import type { Product } from "@/data/products";
import { site } from "@/config/site";
import { earnsCommission } from "@/lib/affiliate";
import { Amazon } from "../products/cards";

function EmbeddedFind({ product: p }: { product: Product }) {
  const path = `/products/${p.slug}`;
  return (
    <aside className="embedded">
      <Link href={path}>
        <Image
          src={p.image}
          width={148}
          height={148}
          alt={p.illustration ? `Illustration for ${p.name}` : p.name}
          className="rounded-md"
        />
      </Link>
      <div>
        <Link href={path} className="font-serif text-xl font-medium">
          {p.name}
        </Link>
        <div className="mt-2 mb-3 text-sm text-muted">{p.description}</div>
        <div className="flex flex-wrap gap-4">
          <Link href={path} className="text-sm font-medium text-forest">
            View Details
          </Link>
          <Amazon product={p} compact />
        </div>
        {earnsCommission(p) && <small className="fine-print">{site.disclosure}</small>}
      </div>
    </aside>
  );
}

export function ArticleBody({ content, products }: { content: string; products: Product[] }) {
  const headings = content
    .split("\n")
    .flatMap((line, i) =>
      line.startsWith("## ") ? [{ id: `section-${i + 1}`, label: line.slice(3) }] : [],
    );
  return (
    <div className="article-copy">
      {headings.length > 0 && (
        <details className="my-8 rounded-lg bg-sand p-6 text-sm">
          <summary className="font-semibold">In this guide</summary>
          <nav aria-label="Table of contents" className="mt-4 grid gap-2">
            {headings.map((h) => (
              <a key={h.id} href={`#${h.id}`}>
                {h.label}
              </a>
            ))}
          </nav>
        </details>
      )}
      <Markdown
        skipHtml
        components={{
          h2: ({ node, children }) => <h2 id={`section-${node?.position?.start.line}`}>{children}</h2>,
          p: ({ children }) => {
            const embed =
              typeof children === "string" && children.trim().match(/^\[\[product:([^\]]+)\]\]$/);
            if (!embed) return <p>{children}</p>;
            const p = products.find((p) => p.id === embed[1]);
            return p ? <EmbeddedFind product={p} /> : null;
          },
          a: ({ href, children }) =>
            href &&
            /^(?:https:\/\/|\/(?!\/)|#)/.test(href) &&
            !/^https:\/\/(?:[^/]+\.)?(?:amazon\.|amzn\.to\/|a\.co\/)/i.test(href) ? (
              <a className="underline" href={href} rel="noopener noreferrer">
                {children}
              </a>
            ) : (
              <>{children}</>
            ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
