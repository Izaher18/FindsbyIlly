"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Gift, ShoppingBag, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { categories, cover } from "@/data/categories";
import { site } from "@/config/site";
import type { Product } from "@/data/products";
import { Photo } from "./ui/photo";
import { pinAttributes } from "./ui/share";

type LookItem = Pick<Product, "id" | "name" | "image" | "slug"> & { x: number; y: number };
export function Hero({ items }: { items: LookItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  return (
    <section className="hero">
      <div className="hero-art">
        <Image
          src="/images/everyday-edit.webp"
          alt="A ceramic vase, coffee mug, headphones and sunglasses on a sunlit oak table"
          fill
          preload
          sizes="(max-width: 760px) 140vw, 90vw"
          quality={90}
          {...pinAttributes({
            title: site.tagline,
            path: "/",
            description: site.description,
            image: "/images/everyday-pin.webp",
          })}
        />
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.slug}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            className="hotspot"
            aria-label={item.name}
          >
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
      <div className="wrap hero-inner">
        <motion.div
          initial={false}
          animate={{ y: reduce ? 0 : [7, 0] }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hero-copy"
        >
          <div className="eyebrow hero-label">The Everyday Edit</div>
          <h1>
            Discover Things
            <br />
            <em>Worth Buying.</em>
          </h1>
          <p>{site.description}</p>
          <div className="hero-actions">
            <Link href="/shop" className="btn primary">
              Explore Our Finds <ArrowRight size={18} />
            </Link>
            <Link href="/gift-guides" className="btn outline-btn">
              <Gift size={18} />
              Browse Gift Guides
            </Link>
          </div>
        </motion.div>
      </div>
      {items.length > 0 && (
        <>
          <button className="look-btn" onClick={() => dialog.current?.showModal()}>
            <ShoppingBag size={16} />
            Shop the look
          </button>
          <dialog
            ref={dialog}
            className="look-modal"
            aria-labelledby="look-title"
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-6">
                <h2 id="look-title">Shop the look</h2>
                <button onClick={() => dialog.current?.close()} aria-label="Close">
                  <X />
                </button>
              </div>
              <p className="my-5 text-sm text-muted">Inspired by the everyday edit</p>
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  onClick={() => dialog.current?.close()}
                  className="flex items-center gap-4 border-t border-line py-3 text-sm font-medium hover:text-forest"
                >
                  <Image width={66} height={66} src={item.image} className="rounded-md" alt="" />
                  {item.name}
                  <ArrowRight className="ml-auto" size={18} />
                </Link>
              ))}
            </div>
          </dialog>
        </>
      )}
    </section>
  );
}

export function CategoryCard({ category: c }: { category: (typeof categories)[number] }) {
  const path = `/categories/${c.slug}`;
  return (
    <div className="category-card">
      <Photo
        data={{ path, title: c.name, image: cover(c.slug), description: c.description }}
        alt={c.alt}
        sizes="(max-width: 760px) 45vw, (max-width: 1100px) 24vw, 16vw"
      />
      <h3>
        <Link href={path}>{c.name}</Link>
      </h3>
    </div>
  );
}

export function CategoryRail() {
  const rail = useRef<HTMLDivElement>(null);
  function slide(direction: number) {
    const el = rail.current;
    if (!el) return;
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const max = el.scrollWidth - el.clientWidth;
    const end = direction > 0 && el.scrollLeft >= max - 2;
    const start = direction < 0 && el.scrollLeft <= 2;
    el.scrollTo({ left: end ? 0 : start ? max : el.scrollLeft + direction * step * 2 });
  }
  return (
    <section className="wrap category-section">
      <div className="section-title">
        <h2>Shop by Category</h2>
        <div className="flex items-center gap-2.5">
          <Link
            href="/categories"
            className="mr-3 hidden text-sm font-medium underline underline-offset-4 sm:block"
          >
            View all
          </Link>
          <button className="circle" onClick={() => slide(-1)} aria-label="Previous categories">
            <ChevronLeft size={19} />
          </button>
          <button className="circle" onClick={() => slide(1)} aria-label="Next categories">
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      <div className="rail" ref={rail}>
        {categories.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>
    </section>
  );
}
