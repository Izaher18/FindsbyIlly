"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowUpRight } from "lucide-react";
import { matches, type searchIndex } from "@/lib/search";

export function SearchBox({ index }: { index: ReturnType<typeof searchIndex> }) {
  const [text, setText] = useState("");
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const query = text.trim();
  const results = query
    ? index
        .filter((item) => matches(item.text, query))
        .sort((a, b) => Number(matches(b.name, query)) - Number(matches(a.name, query)))
    : index.filter((item) => item.kind === "Category");
  function change(value: string) {
    setText(value);
    setActive(-1);
  }
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-3 rounded-lg border border-line bg-white px-5">
        <Search size={20} />
        <input
          type="text"
          autoFocus
          ref={input}
          value={text}
          onChange={(e) => change(e.target.value)}
          placeholder="Try “desk” or “travel”"
          aria-label="Search all finds, guides and categories"
          role="combobox"
          aria-expanded={!!results.length}
          aria-autocomplete="list"
          aria-controls="results"
          aria-activedescendant={active >= 0 ? `result-${active}` : undefined}
          className="h-14 min-w-0 grow"
          onKeyDown={(e) => {
            if (e.key === "Escape") change("");
            if (!results.length || e.nativeEvent.isComposing) return;
            if (e.key === "Enter") router.push(results[Math.max(0, active)].path);
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const i =
                e.key === "ArrowDown"
                  ? (active + 1) % results.length
                  : active <= 0
                    ? results.length - 1
                    : active - 1;
              setActive(i);
              document.getElementById(`result-${i}`)?.scrollIntoView({ block: "nearest" });
            }
          }}
        />
        {text && (
          <button
            aria-label="Clear search"
            onClick={() => {
              change("");
              input.current?.focus();
            }}
          >
            <X size={20} />
          </button>
        )}
      </div>
      <div role="status" className="my-6 text-sm font-medium text-muted">
        {!query
          ? "Browse categories"
          : results.length
            ? `${results.length} result${results.length === 1 ? "" : "s"}`
            : "No matches. Try a different name, category or keyword."}
      </div>
      <div id="results" role="listbox" aria-label="Search results">
        {results.map((item, i) => (
          <Link
            key={item.path}
            id={`result-${i}`}
            href={item.path}
            role="option"
            aria-selected={active === i}
            className="flex items-center gap-4 border-b border-line p-3 hover:bg-sand aria-selected:bg-sand"
          >
            <Image
              src={item.image}
              width={60}
              height={60}
              alt=""
              className="size-15 rounded-md object-cover"
            />
            <div>
              <div className="eyebrow mb-1">{item.kind}</div>
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <ArrowUpRight className="ml-auto" size={17} />
          </Link>
        ))}
      </div>
    </div>
  );
}
