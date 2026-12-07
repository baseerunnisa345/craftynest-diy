import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "All DIY Crafts & Home Decor Ideas",
  description:
    "Browse every DIY crafts and home decor idea list on CraftyNest, newest first.",
};

/**
 * Index of every published article, newest first.
 * Accepts ?category=<name> to filter to one category (used by the
 * homepage category tiles and the header category links).
 */
export default async function AllPosts({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const all = getAllPosts();
  const activeCategory =
    typeof category === "string" && category.length > 0
      ? category
      : undefined;
  const categories = [...new Set(all.map((p) => p.category))];
  const posts = activeCategory
    ? all.filter((p) => p.category === activeCategory)
    : all;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
        CraftyNest
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
        {activeCategory ?? "All Ideas"}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
        {activeCategory
          ? `${posts.length} idea ${posts.length === 1 ? "list" : "lists"} in ${activeCategory} — each one a numbered list of ideas with a photo for every idea.`
          : "Every DIY crafts and home decor idea list on CraftyNest, newest first. Each article is a numbered list of ideas with a photo for every idea."}
      </p>
      {categories.length > 0 && (
        <p className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/posts"
            className={`rounded-full border px-4 py-2 text-sm font-semibold shadow-sm transition-colors ${
              activeCategory
                ? "border-amber-900/15 bg-white text-amber-900 hover:border-terracotta hover:text-terracotta"
                : "border-terracotta bg-terracotta text-white"
            }`}
          >
            All categories
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              href={`/posts?category=${encodeURIComponent(c)}`}
              className={`rounded-full border px-4 py-2 text-sm font-semibold shadow-sm transition-colors ${
                activeCategory === c
                  ? "border-terracotta bg-terracotta text-white"
                  : "border-amber-900/15 bg-white text-amber-900 hover:border-terracotta hover:text-terracotta"
              }`}
            >
              {c}
            </Link>
          ))}
        </p>
      )}
      {posts.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-amber-900/25 bg-parchment p-6 text-stone-600">
          {activeCategory
            ? `No articles in ${activeCategory} yet — try another category.`
            : "No articles published yet — the first article is on its way."}
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
