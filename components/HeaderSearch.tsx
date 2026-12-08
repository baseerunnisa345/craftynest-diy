"use client";

import { useState } from "react";
import Link from "next/link";

export interface SearchItem {
  slug: string;
  title: string;
  category: string;
}

/**
 * Header search: filters the site's articles client-side by title or
 * category as you type. The article list is static and tiny, so no
 * backend or search index is needed. On mobile it collapses to a
 * magnifier button that opens a full-width search row.
 */
export default function HeaderSearch({ items }: { items: SearchItem[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const needle = query.trim().toLowerCase();
  const results =
    needle.length >= 2
      ? items
          .filter(
            (item) =>
              item.title.toLowerCase().includes(needle) ||
              item.category.toLowerCase().includes(needle),
          )
          .slice(0, 6)
      : [];

  const closeOnBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
  };

  const searchBox = (id: string, autoFocus = false) => (
    <div className="relative w-full" onBlur={closeOnBlur}>
      <label htmlFor={id} className="sr-only">
        Search ideas
      </label>
      <input
        id={id}
        type="search"
        value={query}
        autoFocus={autoFocus}
        autoComplete="off"
        placeholder="Search ideas — try “bedroom” or “wreath”"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            (e.target as HTMLInputElement).blur();
          }
        }}
        className="w-full rounded-full border border-amber-900/15 bg-white px-4 py-2 text-sm text-stone-900 shadow-sm outline-none placeholder:text-stone-400 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20"
      />
      {open && needle.length >= 2 && (
        <div className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-xl border border-amber-900/10 bg-white shadow-lg">
          {results.length > 0 ? (
            <ul>
              {results.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/posts/${item.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setMobileOpen(false);
                      setQuery("");
                    }}
                    className="block px-4 py-2.5 hover:bg-amber-50"
                  >
                    <span className="block text-sm font-semibold text-stone-900">
                      {item.title}
                    </span>
                    <span className="block text-xs font-bold tracking-widest text-terracotta uppercase">
                      {item.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-stone-600">
              No ideas match “{query.trim()}”.{" "}
              <Link
                href="/posts"
                onClick={() => {
                  setOpen(false);
                  setMobileOpen(false);
                  setQuery("");
                }}
                className="font-bold text-terracotta underline underline-offset-2"
              >
                Browse all ideas →
              </Link>
            </p>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop / tablet search in the header bar — narrower than
          before so the top row has room to breathe. */}
      <div className="hidden w-full max-w-[220px] md:block lg:max-w-xs">
        {searchBox("header-search-desktop")}
      </div>
      {/* Mobile: magnifier button + full-width row below the bar. */}
      <button
        type="button"
        aria-label={mobileOpen ? "Close search" : "Search ideas"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((v) => !v)}
        className="inline-flex items-center justify-center rounded-full border border-amber-900/15 bg-white p-2 text-stone-700 shadow-sm transition-colors hover:border-terracotta hover:text-terracotta md:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4.5 w-4.5 fill-none stroke-current stroke-2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
      {mobileOpen && (
        <div className="w-full pb-1 md:hidden">
          {searchBox("header-search-mobile", true)}
        </div>
      )}
    </>
  );
}
