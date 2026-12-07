import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

/**
 * Card for one article in a list / related-articles grid.
 * Shows the article's first photo in a portrait crop, with the real
 * idea count as a badge and the category as a pill on the photo, plus
 * a Pinterest "Save" button (always visible on touch screens, on
 * hover on desktop). When an article has no photo yet, it shows a warm
 * placeholder block instead of pretending a photo exists.
 */
export default function ArticleCard({ post }: { post: Post }) {
  const cover = post.images[0];
  const saveUrl = cover
    ? `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
        `${SITE_URL}/posts/${post.slug}`,
      )}&media=${encodeURIComponent(
        `${SITE_URL}/images/${post.slug}/${cover.file}`,
      )}&description=${encodeURIComponent(post.title)}`
    : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-amber-900/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative">
        <Link href={`/posts/${post.slug}`} className="block">
          {cover ? (
            <Image
              src={`/images/${post.slug}/${cover.file}`}
              alt={cover.alt}
              width={768}
              height={1152}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              className="aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 px-6 text-center"
            >
              <span className="font-display text-4xl font-semibold text-terracotta">
                CraftyNest
              </span>
              <span className="text-xs font-bold tracking-widest text-stone-500 uppercase">
                {post.category}
              </span>
            </div>
          )}
        </Link>
        {/* Real idea count, computed from the article's own images. */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm sm:text-xs">
          {post.images.length} ideas
        </span>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-widest text-stone-800 uppercase backdrop-blur-sm sm:text-xs">
          {post.category}
        </span>
        {saveUrl && (
          <a
            href={saveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Save "${post.title}" on Pinterest`}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-pine px-3 py-1.5 text-xs font-bold text-white shadow-md transition-opacity hover:bg-pine-dark focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.99 9.13-.08-.78-.16-1.98.03-2.83.17-.72 1.1-4.6 1.1-4.6s-.28-.56-.28-1.39c0-1.3.75-2.27 1.69-2.27.8 0 1.18.6 1.18 1.31 0 .8-.51 2-.77 3.11-.22.93.46 1.68 1.37 1.68 1.65 0 2.92-1.74 2.92-4.25 0-2.22-1.6-3.77-3.88-3.77-2.64 0-4.19 1.98-4.19 4.03 0 .8.31 1.65.69 2.12.08.09.09.17.07.27-.07.3-.24.96-.27 1.09-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
            </svg>
            Save
          </a>
        )}
      </div>
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="p-4 sm:p-5">
          <h3 className="font-display text-base leading-snug font-semibold text-stone-900 sm:text-xl">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
            {post.description}
          </p>
          <p className="mt-3 text-xs font-semibold text-stone-500">
            {post.designs.length} ideas ·{" "}
            <time dateTime={post.date}>{post.date}</time>
          </p>
        </div>
      </Link>
    </article>
  );
}
