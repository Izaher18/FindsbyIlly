import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absolute, site } from "@/config/site";

export function seo(
  path: string,
  title: string,
  description: string,
  image = "/images/everyday-edit.webp",
  article = false,
): Metadata {
  const url = absolute(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      siteName: site.name,
      url,
      type: article ? "article" : "website",
      images: [{ url: absolute(image), alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absolute(image)] },
    robots: site.indexable
      ? { index: true, follow: true, googleBot: { "max-image-preview": "large" } }
      : { index: false, follow: false },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Breadcrumbs({ items }: { items: [string, string][] }) {
  const trail = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: trail.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: absolute(href),
          })),
        }}
      />
      {trail.map(([name, href], i) =>
        i === trail.length - 1 ? (
          <span key={href} aria-current="page">
            {name}
          </span>
        ) : (
          <span key={href}>
            <Link href={href}>{name}</Link>
            <ChevronRight size={14} />
          </span>
        ),
      )}
    </nav>
  );
}
