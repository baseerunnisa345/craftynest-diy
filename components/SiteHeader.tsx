"use client";

import { useState } from "react";
import Link from "next/link";
import HeaderSearch, { type SearchItem } from "@/components/HeaderSearch";
import { PINTEREST_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

/** Top category links shown in the header (each filters /posts). */
const HEADER_CATEGORIES = ["Room Decor", "Christmas", "DIY Crafts"];

/** All navigation links, in order. */
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Ideas", href: "/posts" },
  ...HEADER_CATEGORIES.map((category) => ({
    label: category,
    href: `/posts?category=${encodeURIComponent(
      category === "Christmas" ? "Christmas Decor" : category,
    )}`,
  })),
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Site header: brand + search + Pinterest on the top row, navigation
 * on its own slim row below (desktop), and a hamburger menu on mobile.
 * The old single-row layout squeezed the logo, a wide search box,
 * 7 nav links and the Pinterest button into one line, so the links
 * overlapped on laptop widths — the nav now has a row of its own and
 * can never collide with anything.
 */
export default function SiteHeader({
  searchItems,
}: {
  searchItems: SearchItem[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-900/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        {/* Top row: logo + search + Pinterest + hamburger. */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
          <Link href="/" className="flex shrink-0 flex-col leading-tight">
            <span className="font-display text-2xl font-semibold tracking-tight text-terracotta sm:text-3xl">
              {SITE_NAME}
            </span>
            <span className="text-[11px] font-bold tracking-widest text-stone-500 uppercase">
              {SITE_TAGLINE}
            </span>
          </Link>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2 sm:gap-3">
            <HeaderSearch items={searchItems} />
            <a
              href={PINTEREST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.99 9.13-.08-.78-.16-1.98.03-2.83.17-.72 1.1-4.6 1.1-4.6s-.28-.56-.28-1.39c0-1.3.75-2.27 1.69-2.27.8 0 1.18.6 1.18 1.31 0 .8-.51 2-.77 3.11-.22.93.46 1.68 1.37 1.68 1.65 0 2.92-1.74 2.92-4.25 0-2.22-1.6-3.77-3.88-3.77-2.64 0-4.19 1.98-4.19 4.03 0 .8.31 1.65.69 2.12.08.09.09.17.07.27-.07.3-.24.96-.27 1.09-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
              <span className="hidden sm:inline">Pinterest</span>
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex shrink-0 items-center justify-center rounded-full border border-amber-900/15 bg-white p-2 text-stone-700 shadow-sm transition-colors hover:border-terracotta hover:text-terracotta lg:hidden"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current stroke-2"
                >
                  <path
                    strokeLinecap="round"
                    d="M6 6l12 12M18 6L6 18"
                  />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current stroke-2"
                >
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Desktop navigation: its own row, centred, never crowded. */}
        <nav
          aria-label="Main navigation"
          className="hidden border-t border-amber-900/10 lg:block"
        >
          <ul className="flex items-center justify-center gap-x-7 py-2.5 text-sm font-semibold text-stone-700">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="whitespace-nowrap hover:text-terracotta"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile navigation: stacked panel under the top row. */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-amber-900/10 py-2 lg:hidden"
          >
            <ul className="flex flex-col text-sm font-semibold text-stone-700">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-2 py-2.5 hover:bg-amber-50 hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
