import Image from "next/image";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getAllPosts, getPostBySlug, type Post } from "@/lib/posts";
import {
  CURRENT_SEASON,
  ESRA_BAND_IMAGE,
  HERO_IMAGE,
  PINTEREST_BOARDS,
  PINTEREST_URL,
  PINTEREST_USERNAME,
  SEASONAL_ROWS,
} from "@/lib/site";

/** Categories shown as photo tiles on the homepage (max 8). */
const CATEGORY_TILES = [
  "Room Decor",
  "Bedroom Decor",
  "Wall Decor",
  "DIY Crafts",
  "Home Decor",
  "Kitchen Decor",
  "Christmas Decor",
  "Bathroom Decor",
];

/** Hand-curated themed rows: title, one-line promise, article slugs. */
const THEMED_ROWS: { title: string; promise: string; slugs: string[] }[] = [
  {
    title: "By room",
    promise: "One idea list for every room in the house.",
    slugs: [
      "diy-bedroom-decor-ideas",
      "diy-kitchen-decor-ideas",
      "diy-bathroom-decor-ideas",
      "diy-entryway-decor-ideas",
    ],
  },
  {
    title: "Crafts to make this weekend",
    promise: "Small projects, simple materials, finished by Sunday.",
    slugs: [
      "diy-craft-ideas-for-home",
      "diy-candle-holder-ideas",
      "diy-plant-decor-ideas",
      "diy-photo-wall-ideas",
    ],
  },
];

/**
 * Topic pills under the hero. Every pill has a real destination —
 * never add a pill with nowhere to go.
 */
const TOPIC_PILLS: { label: string; href: string }[] = [
  { label: "Christmas", href: "/posts?category=Christmas%20Decor" },
  { label: "Small spaces", href: "/posts?category=Small%20Space%20Decor" },
  { label: "Farmhouse", href: "/posts?category=Farmhouse%20Decor" },
  { label: "Wreaths", href: "/posts/diy-wreath-ideas-for-front-door" },
  { label: "Kids rooms", href: "/posts/diy-kids-room-decor-ideas" },
  { label: "Candle holders", href: "/posts/diy-candle-holder-ideas" },
  { label: "Photo walls", href: "/posts/diy-photo-wall-ideas" },
  { label: "Plants", href: "/posts/diy-plant-decor-ideas" },
];

/**
 * "Esra's picks" — hand-picked lists with a personal note each.
 * These are Esra's own choices, NOT "most popular" or "most saved":
 * no popularity data exists, so never label them that way.
 */
const PICKS: { slug: string; note: string }[] = [
  {
    slug: "easy-diy-room-decor-ideas",
    note: "The list that started CraftyNest.",
  },
  {
    slug: "diy-wreath-ideas-for-front-door",
    note: "My favourite front-door welcome this December.",
  },
  {
    slug: "diy-craft-ideas-for-home",
    note: "Small projects, finished by Sunday.",
  },
  {
    slug: "diy-farmhouse-decor-ideas",
    note: "For slow mornings and warm wood.",
  },
];

/**
 * "Questions people ask" — real questions, verified verbatim in the
 * article files. The answer excerpt is taken from the article's own
 * FAQ (first 25 words) at render time, never re-typed here.
 */
const FAQ_PICKS: { slug: string; question: string }[] = [
  {
    slug: "easy-diy-room-decor-ideas",
    question: "What are the easiest DIY room decor ideas for beginners?",
  },
  {
    slug: "cozy-winter-bedroom-ideas",
    question: "How do I make my bedroom cozy in winter?",
  },
  {
    slug: "diy-candle-holder-ideas",
    question: "What is the easiest DIY candle holder to make?",
  },
  {
    slug: "diy-wreath-ideas-for-front-door",
    question: "How do I make a wreath for my front door?",
  },
];

/**
 * "Every list, at a glance" — every list, grouped by hand, each
 * appearing exactly once. Group counts are computed from the resolved
 * posts, never hard-coded.
 */
const INDEX_GROUPS: { title: string; items: { slug: string; label: string }[] }[] = [
  {
    title: "By room",
    items: [
      { slug: "diy-bedroom-decor-ideas", label: "Bedroom decor" },
      { slug: "cozy-winter-bedroom-ideas", label: "Cozy winter bedroom" },
      { slug: "diy-kids-room-decor-ideas", label: "Kids room" },
      { slug: "diy-bathroom-decor-ideas", label: "Bathroom decor" },
      { slug: "diy-kitchen-decor-ideas", label: "Kitchen decor" },
      { slug: "diy-entryway-decor-ideas", label: "Entryway decor" },
      { slug: "diy-coffee-table-decor-ideas", label: "Coffee table decor" },
      { slug: "easy-diy-room-decor-ideas", label: "Room decor" },
      { slug: "diy-wall-decor-ideas", label: "Wall decor" },
      { slug: "diy-balcony-decor-ideas", label: "Balcony decor" },
      {
        slug: "laundry-room-organization-small-space-ideas",
        label: "Laundry room organization",
      },
    ],
  },
  {
    title: "By style",
    items: [
      { slug: "diy-farmhouse-decor-ideas", label: "Farmhouse decor" },
      { slug: "diy-boho-home-decor-ideas", label: "Boho decor" },
      { slug: "diy-small-space-decor-ideas", label: "Small space decor" },
      { slug: "diy-upcycled-furniture-ideas", label: "Upcycled furniture" },
      { slug: "diy-thrifted-home-decor-ideas", label: "Thrifted home decor" },
      { slug: "diy-painted-furniture-ideas", label: "Painted furniture" },
      { slug: "garage-storage-bins-organization-labels-ideas", label: "Garage storage bins" },
      { slug: "under-stairs-storage-drawers-diy-ideas", label: "Under stairs storage" },
      { slug: "linen-closet-organization-labels-ideas", label: "Linen closet organization" },
      { slug: "reading-nook-window-seat-cozy-ideas", label: "Reading nook window seats" },
      { slug: "craft-paper-storage-organizer-ideas", label: "Craft paper storage" },
    ],
  },
  {
    title: "By craft",
    items: [
      { slug: "diy-candle-holder-ideas", label: "Candle holders" },
      { slug: "diy-craft-ideas-for-home", label: "Crafts for home" },
      { slug: "diy-plant-decor-ideas", label: "Plant decor" },
      { slug: "diy-photo-wall-ideas", label: "Photo walls" },
      { slug: "diy-shelf-decor-ideas", label: "Shelf decor" },
      { slug: "diy-calendar-ideas-2027", label: "Calendar 2027" },
      { slug: "diy-vision-board-ideas", label: "Vision boards" },
      { slug: "paper-star-garland-ideas", label: "Paper star garlands" },
      { slug: "heart-garland-diy-paper-ideas", label: "Heart garlands" },
      { slug: "snowman-sock-craft-diy-winter-ideas", label: "Snowman sock crafts" },
      { slug: "pinecone-bird-feeder-diy-winter-ideas", label: "Pinecone bird feeders" },
      { slug: "winter-table-runner-sewing-pattern-ideas", label: "Winter table runners" },
      { slug: "diy-picture-frame-mat-decorating-ideas", label: "Picture frame mat decorating" },
      { slug: "felt-valentine-envelope-diy-ideas", label: "Felt Valentine envelopes" },
      { slug: "valentine-mailbox-diy-tutorial-ideas", label: "Valentine mailboxes" },
      { slug: "paper-rose-bouquet-diy-valentine-ideas", label: "Paper rose bouquets" },
      { slug: "crochet-heart-coaster-pattern-ideas", label: "Crochet heart coasters" },
      { slug: "valentines-balloon-garland-ideas", label: "Valentines balloon garlands" },
    ],
  },
  {
    title: "Seasonal",
    items: [
      { slug: "diy-christmas-table-decor-ideas", label: "Christmas table" },
      {
        slug: "diy-christmas-living-room-decor-ideas",
        label: "Christmas living room",
      },
      { slug: "diy-wreath-ideas-for-front-door", label: "Wreaths" },
      { slug: "diy-reindeer-craft-ideas", label: "Reindeer crafts" },
      {
        slug: "candy-cane-ornaments-diy-craft-ideas",
        label: "Candy cane ornaments",
      },
      { slug: "diy-christmas-games-ideas", label: "Christmas games" },
      { slug: "diy-elf-on-the-shelf-ideas", label: "Elf on the Shelf" },
      { slug: "diy-simmer-pot-gift-ideas", label: "Simmer pot gifts" },
      {
        slug: "diy-hot-chocolate-station-bar-ideas",
        label: "Hot chocolate station",
      },
      { slug: "diy-paper-snowflake-ideas", label: "Paper snowflakes" },
      {
        slug: "diy-gingerbread-house-painting-ideas",
        label: "Gingerbread house painting",
      },
      {
        slug: "new-years-balloon-garland-ideas",
        label: "New Years balloon garlands",
      },
      {
        slug: "diy-new-years-decorations-with-paper",
        label: "New Years paper decorations",
      },
      { slug: "january-home-reset-ideas", label: "January home reset" },
    ],
  },
];

/** First `words` words of `text`, with an ellipsis when cut short. */
function excerptWords(text: string, words: number): string {
  const parts = text.split(/\s+/).filter(Boolean);
  return parts.length > words ? `${parts.slice(0, words).join(" ")}…` : text;
}

/**
 * Homepage (v3): photo hero, topic pills, trust stats, how-to-use
 * strip, seasonal row with a "start here" guide card, photo-tile
 * category browse, Esra band, latest ideas, Esra's picks, themed
 * rows, Pinterest boards band, real questions, the making-of process,
 * final CTA, and a full index of every list. Every count on the page
 * is computed from the real posts data — nothing is hard-coded or
 * invented.
 */
export default function Home() {
  const posts = getAllPosts();

  // Trust stats — computed, never hard-coded. One photo per idea
  // (validated at build time), so photo count == idea count.
  const totalLists = posts.length;
  const totalIdeas = posts.reduce((n, p) => n + p.images.length, 0);
  const totalPhotos = totalIdeas;
  const totalQuestions = posts.reduce((n, p) => n + p.faqs.length, 0);

  const seasonal = SEASONAL_ROWS[CURRENT_SEASON];
  const seasonalPosts = seasonal
    ? seasonal.slugs
        .map((slug) => getPostBySlug(slug))
        .filter((post): post is Post => post !== null)
    : [];
  const startHerePost = seasonal ? getPostBySlug(seasonal.startHereSlug) : null;

  const categoryTiles = CATEGORY_TILES.map((category) => {
    const inCategory = posts.filter((p) => p.category === category);
    return {
      category,
      ideas: inCategory.reduce((n, p) => n + p.images.length, 0),
      cover: inCategory[0]?.images[0],
      coverSlug: inCategory[0]?.slug,
    };
  }).filter(
    (tile): tile is typeof tile & { cover: NonNullable<typeof tile.cover>; coverSlug: string } =>
      Boolean(tile.cover && tile.coverSlug),
  );

  // Categories the 8 photo tiles omit, with counts computed from posts.
  const missingCategories = Array.from(
    new Set(posts.map((p) => p.category)),
  )
    .filter((category) => !CATEGORY_TILES.includes(category))
    .sort()
    .map((category) => ({
      category,
      ideas: posts
        .filter((p) => p.category === category)
        .reduce((n, p) => n + p.images.length, 0),
    }));

  const latestPosts = posts.slice(0, 6);

  const pickItems = PICKS.map((pick) => {
    const post = getPostBySlug(pick.slug);
    return post ? { post, note: pick.note } : null;
  }).filter((item): item is { post: Post; note: string } => item !== null);

  const boardTiles = PINTEREST_BOARDS.map((board) => {
    const cover = getPostBySlug(board.coverSlug)?.images[0];
    return { ...board, cover };
  }).filter(
    (board): board is typeof board & { cover: NonNullable<typeof board.cover> } =>
      Boolean(board.cover),
  );

  const themedRows = THEMED_ROWS.map((row) => ({
    ...row,
    posts: row.slugs
      .map((slug) => getPostBySlug(slug))
      .filter((post): post is Post => post !== null),
  })).filter((row) => row.posts.length > 0);

  // FAQ picks: question + first 25 words of the article's own answer.
  const faqItems = FAQ_PICKS.map((pick) => {
    const post = getPostBySlug(pick.slug);
    const faq = post?.faqs.find((f) => f.question === pick.question);
    return post && faq
      ? { post, question: faq.question, excerpt: excerptWords(faq.answer, 25) }
      : null;
  }).filter(
    (item): item is { post: Post; question: string; excerpt: string } =>
      item !== null,
  );

  const indexGroups = INDEX_GROUPS.map((group) => ({
    title: group.title,
    links: group.items
      .map((item) => {
        const post = getPostBySlug(item.slug);
        return post ? { post, label: item.label } : null;
      })
      .filter((link): link is { post: Post; label: string } => link !== null),
  })).filter((group) => group.links.length > 0);

  return (
    <div>
      {/* Hero — full-width photo with the headline over it */}
      <section className="relative overflow-hidden">
        <div className="relative aspect-[2/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10"
          />
        </div>
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:pb-14">
            <p className="text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
              DIY Crafts &amp; Home Decor Ideas
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-white sm:text-6xl">
              Make something beautiful at home
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
              Easy DIY crafts and home decor ideas you can actually make at
              home. Every article is a numbered list of ideas with a photo for
              each one — browse, save your favourites, and try something new
              this week.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/posts"
                className="rounded-full bg-terracotta px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                {posts.length > 0
                  ? `Browse all ${posts.length} idea lists →`
                  : "Browse all ideas →"}
              </Link>
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Follow on Pinterest ({PINTEREST_USERNAME})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by topic — pills, each with a real destination */}
      <section className="border-b border-amber-900/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-3">
          <span className="shrink-0 text-xs font-bold tracking-[0.2em] text-stone-500 uppercase">
            Browse by topic:
          </span>
          {TOPIC_PILLS.map((pill) => (
            <Link
              key={pill.label}
              href={pill.href}
              className="shrink-0 rounded-full border border-amber-900/20 bg-parchment px-4 py-1.5 text-sm font-bold text-stone-700 transition-colors hover:border-terracotta hover:text-terracotta"
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Trust strip — real stats, then the 3 trust cards */}
      <section className="border-b border-amber-900/10 bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                {totalLists}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-stone-500 uppercase">
                Idea lists
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                {totalIdeas}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-stone-500 uppercase">
                Ideas
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                {totalPhotos}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-stone-500 uppercase">
                Photos
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-stone-900 sm:text-4xl">
                {totalQuestions}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-stone-500 uppercase">
                Questions answered
              </p>
            </div>
          </div>
          <p className="mt-5 text-center text-sm text-stone-500">
            Every number on this page is counted from the real articles —
            nothing is estimated.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div className="rounded-xl bg-white/70 px-4 py-3 shadow-sm">
              <p className="font-display text-lg font-semibold text-stone-900">
                Numbered idea lists
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Clear, scannable lists — find an idea in seconds.
              </p>
            </div>
            <div className="rounded-xl bg-white/70 px-4 py-3 shadow-sm">
              <p className="font-display text-lg font-semibold text-stone-900">
                One photo per idea
              </p>
              <p className="mt-1 text-sm text-stone-600">
                See exactly what each idea looks like before you start.
              </p>
            </div>
            <div className="rounded-xl bg-white/70 px-4 py-3 shadow-sm">
              <p className="font-display text-lg font-semibold text-stone-900">
                Made to actually try
              </p>
              <p className="mt-1 text-sm text-stone-600">
                Simple materials, honest steps, and realistic results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to use CraftyNest — three steps for first-time visitors */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
          New here? Three steps.
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          <div className="border-t-2 border-terracotta/60 pt-4">
            <p className="font-display text-lg font-semibold text-stone-900">
              <span className="text-terracotta">1.</span> Pick a room or a
              craft
            </p>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              {totalLists} idea lists, one for every room and every weekend
              project.
            </p>
          </div>
          <div className="border-t-2 border-terracotta/60 pt-4">
            <p className="font-display text-lg font-semibold text-stone-900">
              <span className="text-terracotta">2.</span> Save your
              favourites
            </p>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              Tap Save on any card to keep it on Pinterest.
            </p>
          </div>
          <div className="border-t-2 border-terracotta/60 pt-4">
            <p className="font-display text-lg font-semibold text-stone-900">
              <span className="text-terracotta">3.</span> Make it this
              weekend
            </p>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              Simple materials, one free afternoon.
            </p>
          </div>
        </div>
      </section>

      {/* Seasonal row — guide card first, then the article cards */}
      {seasonal && seasonalPosts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-12">
          <p className="text-xs font-bold tracking-[0.2em] text-pine uppercase">
            Seasonal
          </p>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              {seasonal.title}
            </h2>
            <Link
              href="/posts?category=Christmas%20Decor"
              className="text-sm font-bold text-pine underline underline-offset-4 hover:text-pine-dark"
            >
              See all Christmas ideas →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-3">
            <div className="flex flex-col self-start rounded-2xl bg-pine px-6 py-8 text-white shadow-sm sm:px-8">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-amber-200 uppercase">
                  {seasonal.guideEyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {seasonal.guideHeading}
                </h3>
                <p className="mt-3 leading-relaxed text-white/85">
                  {seasonal.guideText}
                </p>
              </div>
              <p className="mt-6">
                <Link
                  href={
                    startHerePost ? `/posts/${startHerePost.slug}` : "/posts"
                  }
                  className="inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-pine shadow-sm transition-colors hover:bg-amber-50"
                >
                  {seasonal.startHereLabel} →
                </Link>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-2">
              {seasonalPosts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Browse by category — photo tiles */}
      {categoryTiles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14">
          <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
            Browse by category
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Find ideas for every room
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {categoryTiles.map((tile) => (
              <Link
                key={tile.category}
                href={`/posts?category=${encodeURIComponent(tile.category)}`}
                className="group relative block overflow-hidden rounded-2xl shadow-sm transition-shadow hover:shadow-lg"
              >
                <Image
                  src={`/images/${tile.coverSlug}/${tile.cover.file}`}
                  alt={tile.cover.alt}
                  width={768}
                  height={960}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-lg leading-snug font-semibold text-white">
                    {tile.category}
                  </p>
                  <p className="mt-0.5 text-xs font-bold tracking-wide text-white/85">
                    {tile.ideas} ideas
                  </p>
                </div>
              </Link>
            ))}
          </div>
          {missingCategories.length > 0 && (
            <p className="mt-5 text-sm text-stone-600">
              More to browse:{" "}
              {missingCategories.map((item, i) => (
                <span key={item.category}>
                  {i > 0 && <span className="mx-1 text-stone-400">—</span>}
                  <Link
                    href={`/posts?category=${encodeURIComponent(item.category)}`}
                    className="font-bold text-pine underline underline-offset-4 hover:text-pine-dark"
                  >
                    {item.category} · {item.ideas} ideas
                  </Link>
                </span>
              ))}
            </p>
          )}
          <p className="mt-5">
            <Link
              href="/posts"
              className="text-sm font-bold text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
            >
              View all categories →
            </Link>
          </p>
        </section>
      )}

      {/* Hi, I'm Esra */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="grid items-center gap-8 rounded-2xl bg-white px-6 py-10 shadow-sm sm:grid-cols-5 sm:px-10">
          <div className="sm:col-span-2">
            <Image
              src={ESRA_BAND_IMAGE.src}
              alt={ESRA_BAND_IMAGE.alt}
              width={768}
              height={1152}
              sizes="(max-width: 640px) 100vw, 40vw"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="sm:col-span-3">
            <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
              Hello
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Hi, I&rsquo;m Esra
            </h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              I make easy DIY crafts and home decor ideas you can actually
              try at home — one numbered list at a time, with a photo for
              every idea. Everything here is made for real homes and real
              weekends.
            </p>
            <p className="mt-3 leading-relaxed text-stone-600">
              Come say hello on Pinterest — new ideas every week.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="rounded-full bg-terracotta px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
              >
                About CraftyNest →
              </Link>
              <a
                href={PINTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-pine/40 px-6 py-3 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-white"
              >
                Follow {PINTEREST_USERNAME} on Pinterest
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Latest ideas
          </h2>
          {posts.length > 0 && (
            <Link
              href="/posts"
              className="text-sm font-bold text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
            >
              Browse all ideas →
            </Link>
          )}
        </div>
        {posts.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-amber-900/25 bg-parchment p-6 text-stone-600">
            No articles published yet — the first article is on its way.
            Follow us on Pinterest to see new ideas as soon as they are
            published.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      {/* Esra's picks */}
      {pickItems.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Esra&rsquo;s picks
            </h2>
            <Link
              href="/posts"
              className="text-sm font-bold text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
            >
              Browse all ideas →
            </Link>
          </div>
          <p className="mt-2 max-w-2xl text-stone-600">
            The four lists I send friends first.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {pickItems.map(({ post, note }) => (
              <div key={post.slug}>
                <ArticleCard post={post} />
                <p className="mt-3 px-1 text-sm leading-relaxed text-stone-600 italic">
                  &ldquo;{note}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Themed rows */}
      {themedRows.map((row) => (
        <section key={row.title} className="mx-auto max-w-6xl px-4 pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              {row.title}
            </h2>
            <Link
              href="/posts"
              className="text-sm font-bold text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
            >
              See all →
            </Link>
          </div>
          <p className="mt-2 max-w-2xl text-stone-600">{row.promise}</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {row.posts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ))}

      {/* Pinterest boards band */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="rounded-2xl bg-pine px-6 py-10 text-white sm:px-10">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-200 uppercase">
            Pinterest
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            Save ideas for later
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-white/85">
            Follow CraftyNest on Pinterest for new DIY crafts and home decor
            ideas every week — and save your favourites from our boards.
          </p>
          {boardTiles.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {boardTiles.map((board) => (
                <a
                  key={board.name}
                  href={board.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-xl shadow-md"
                >
                  <Image
                    src={`/images/${board.coverSlug}/${board.cover.file}`}
                    alt={board.cover.alt}
                    width={768}
                    height={480}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                    <span className="font-display text-base leading-snug font-semibold text-white sm:text-lg">
                      {board.name}
                    </span>
                    <span className="shrink-0 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-pine">
                      Follow board
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
          <p className="mt-8">
            <a
              href={PINTEREST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-pine shadow-sm transition-colors hover:bg-amber-50"
            >
              Follow {PINTEREST_USERNAME} on Pinterest
            </a>
          </p>
        </div>
      </section>

      {/* Questions people ask — real FAQs from the articles */}
      {faqItems.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14">
          <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Questions people ask
          </h2>
          <p className="mt-2 max-w-2xl text-stone-600">
            Real answers from the idea lists — {totalQuestions} questions
            answered across all {totalLists} lists.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-amber-900/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <h3 className="text-lg font-bold text-stone-900">
                  {item.question}
                </h3>
                <p className="mt-2 leading-relaxed text-stone-700">
                  {item.excerpt}
                </p>
                <p className="mt-3">
                  <Link
                    href={`/posts/${item.post.slug}#faqs`}
                    className="text-sm font-bold text-terracotta underline underline-offset-4 hover:text-terracotta-dark"
                  >
                    Read the answer in &ldquo;{item.post.title}&rdquo; →
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* How every list is made */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="rounded-2xl bg-parchment px-6 py-10 sm:px-10">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            How every list is made
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-display text-2xl font-semibold text-terracotta">
                1.
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-stone-900">
                Real photos first
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Every idea starts with a real photo, checked full-frame
                before it makes the list.
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-terracotta">
                2.
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-stone-900">
                Counted twice
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                If the title says 32 ideas, there are 32 ideas — and 32
                photos to match.
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-terracotta">
                3.
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-stone-900">
                Written from the photo
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Every description is written from what the photo actually
                shows.
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-terracotta">
                4.
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-stone-900">
                Made to try
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Simple materials, honest steps, and a project you can
                finish in a weekend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final call to action */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 text-center">
          <h2 className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Browse all {posts.length} idea lists
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-stone-600">
            Every list is a numbered set of ideas with a photo for each one —
            pick a room and start making.
          </p>
          <p className="mt-6">
            <Link
              href="/posts"
              className="inline-block rounded-full bg-terracotta px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              Browse all ideas →
            </Link>
          </p>
        </section>
      )}

      {/* Every list, at a glance */}
      {indexGroups.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-14">
          <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
            Full library
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
            Every list, at a glance
          </h2>
          <p className="mt-2 max-w-2xl text-stone-600">
            All {totalLists} idea lists — {totalIdeas} ideas, one photo for
            each one.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {indexGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-lg font-semibold text-stone-900">
                  {group.title}{" "}
                  <span className="text-sm font-bold text-stone-500">
                    ({group.links.length}{" "}
                    {group.links.length === 1 ? "list" : "lists"})
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-loose">
                  {group.links.map((link, i) => (
                    <span key={link.post.slug}>
                      {i > 0 && (
                        <span className="mx-1.5 text-stone-300">·</span>
                      )}
                      <Link
                        href={`/posts/${link.post.slug}`}
                        className="font-semibold text-pine underline-offset-4 hover:text-pine-dark hover:underline"
                      >
                        {link.label}
                      </Link>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
