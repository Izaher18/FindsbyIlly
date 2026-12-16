import Link from "next/link";
import { categories } from "@/data/categories";
import { site } from "@/config/site";
import { hasAffiliateLinks } from "@/lib/content";
import { Brand } from "./brand";
import { Pinterest, Pin } from "../ui/share";

const explore = [
  ["Shop All", "/shop"],
  ["Latest Finds", "/shop?sort=newest"],
  ["Collections", "/collections"],
  ["Buying Guides", "/guides"],
  ["Gift Guides", "/gift-guides"],
  ["Saved Finds", "/saved"],
];
const info = [
  ["About Us", "/about"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Use", "/terms"],
  ["Affiliate Disclosure", "/affiliate-disclosure"],
];

export function PinterestLink() {
  return site.socials.pinterest ? (
    <a className="text-link" target="_blank" rel="noopener noreferrer" href={site.socials.pinterest}>
      <Pinterest />
      Follow on Pinterest
    </a>
  ) : (
    <Pin
      data={{
        path: "/",
        title: site.name,
        description: site.description,
        image: "/images/everyday-pin.webp",
      }}
    />
  );
}

export async function Footer() {
  const affiliate = await hasAffiliateLinks();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-links">
          <div>
            <Brand />
            <p className="mt-5 mb-6 max-w-xs">
              Practical, stylish finds and thoughtful guides for a little more ease in everyday life.
            </p>
            <PinterestLink />
          </div>
          <div>
            <h2>Explore</h2>
            {explore.map(([name, url]) => (
              <Link key={url} href={url}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <h2>Categories</h2>
            {categories.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div>
            <h2>Information</h2>
            {info.map(([name, url]) => (
              <Link key={url} href={url}>
                {name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line py-6 text-xs">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>{affiliate ? site.disclosure : site.independentNotice}</span>
        </div>
      </div>
    </footer>
  );
}
