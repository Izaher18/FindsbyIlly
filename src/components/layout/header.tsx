"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Heart, Menu, Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import { Brand } from "./brand";
import { useSaved } from "../products/favorites";

const links = [
  ["Home", "/"],
  ["Shop All", "/shop"],
  ["Categories", "/categories"],
  ["Collections", "/collections"],
  ["Buying Guides", "/guides"],
  ["Gift Guides", "/gift-guides"],
  ["About", "/about"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const count = useSaved().length;
  const close = () => {
    setOpen(false);
    setDropdown(false);
  };
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <header
      className="header"
      ref={header}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (dropdown) {
          setDropdown(false);
          toggle.current?.focus();
        } else if (open) {
          close();
          menu.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap header-row">
        <button
          ref={menu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="primary-nav"
          aria-expanded={open}
          className="mobile-toggle"
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Brand />
        <nav id="primary-nav" aria-label="Main" className={`nav ${open ? "is-open" : ""}`}>
          {links.map(([label, href]) =>
            href === "/categories" ? (
              <div
                key={href}
                className="category-toggle"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
                }}
              >
                <button
                  ref={toggle}
                  className="nav-link"
                  aria-expanded={dropdown}
                  aria-controls="categories"
                  onClick={() => setDropdown(!dropdown)}
                >
                  Categories <ChevronDown size={15} />
                </button>
                {dropdown && (
                  <div id="categories" className="dropdown">
                    {categories.map((c) => (
                      <Link key={c.slug} href={`/categories/${c.slug}`}>
                        {c.name}
                      </Link>
                    ))}
                    <Link className="font-semibold" href="/categories">
                      All categories
                    </Link>
                    <Link className="font-semibold" href="/shop?sort=newest">
                      Latest Finds
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                className="nav-link"
              >
                {label}
              </Link>
            ),
          )}
          <Link href="/shop?sort=newest" className="mobile-only nav-link">
            Latest Finds
          </Link>
        </nav>
        <div className="utility">
          <Link href="/search" aria-label="Search">
            <Search />
          </Link>
          <Link href="/saved" aria-label={`Saved products (${count})`}>
            <Heart />
            {count > 0 && <span>{count}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
