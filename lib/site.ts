// Site-wide constants for CraftyNest.
// Single source of truth for the domain, site name and social handles.
// Change SITE_URL here if the domain ever changes — every page, the
// sitemap and all structured data read from this file.

export const SITE_URL = "https://diy.bilalmania.com";
export const SITE_NAME = "CraftyNest";
export const SITE_TAGLINE = "DIY Crafts & Home Decor Ideas";
export const PINTEREST_URL = "https://www.pinterest.com/craftynest03/";
export const PINTEREST_USERNAME = "@craftynest03";

/**
 * The two real Pinterest boards, with a representative article whose
 * first image is used as the board's cover tile on the homepage.
 * No follower counts are shown anywhere (the account is new).
 */
export const PINTEREST_BOARDS: {
  name: string;
  url: string;
  /** Slug of an article whose first image stands in as the board cover. */
  coverSlug: string;
}[] = [
  {
    name: "DIY Crafts & Home Decor Ideas",
    url: "https://www.pinterest.com/craftynest03/diy-crafts-home-decor-ideas/",
    coverSlug: "diy-craft-ideas-for-home",
  },
  {
    name: "Easy DIY Room Decor Ideas",
    url: "https://www.pinterest.com/craftynest03/easy-diy-room-decor-ideas/",
    coverSlug: "easy-diy-room-decor-ideas",
  },
];

/**
 * Homepage hero photo — a real, verified article image (Article 19's
 * bright wreath on a dark door; the dark background keeps white
 * headline text legible). Alt text is the image's own frontmatter alt.
 */
export const HERO_IMAGE = {
  src: "/images/diy-wreath-ideas-for-front-door/diy-wreath-ideas-for-front-door-bright-poppy-peony-wreath-dark-door.webp",
  alt: "Bright floral wreath with orange poppies, peonies and thistles on a dark door",
};

/**
 * "Hi, I'm Esra" band photo — a warm craft-desk scene made for the
 * homepage (Esra has not shared a personal photo yet; when she does,
 * this swaps to her real photo). It is a picture of the craft desk,
 * not a portrait of Esra — do not present it as one.
 */
export const ESRA_BAND_IMAGE = {
  src: "/images/about/esra-craft-desk.webp",
  alt: "A craft desk with cream and terracotta yarn, a macrame wall hanging, scissors and dried flowers",
};

/**
 * Seasonal row on the homepage. Change CURRENT_SEASON (and add a row
 * here) to rotate the row with the calendar — spring, summer, autumn.
 */
export const SEASONAL_ROWS: Record<
  string,
  {
    title: string;
    pitch: string;
    slugs: string[];
    /** Slug of the list the seasonal guide card's button points to. */
    startHereSlug: string;
    /** Button label on the guide card. */
    startHereLabel: string;
    /** Guide card copy — rotate these with the season, same as the row. */
    guideEyebrow: string;
    guideHeading: string;
    guideText: string;
  }
> = {
  christmas: {
    title: "Christmas & Winter Ideas",
    pitch:
      "Cosy Christmas tables, glowing living rooms, snug winter bedrooms — and a wreath for the front door.",
    slugs: [
      "diy-christmas-table-decor-ideas",
      "diy-christmas-living-room-decor-ideas",
      "cozy-winter-bedroom-ideas",
      "diy-wreath-ideas-for-front-door",
    ],
    startHereSlug: "diy-christmas-table-decor-ideas",
    startHereLabel: "Start with the Christmas table",
    guideEyebrow: "Your guide to Christmas",
    guideHeading: "Start with these lists",
    guideText:
      "Four lists to get your home ready for Christmas — the table, the living room, a snug bedroom, and the front door.",
  },
  newyear: {
    title: "New Year & January Ideas",
    pitch:
      "Balloon garlands and paper decorations for the party, star garlands for a cosy corner — and a calm January reset for the whole home.",
    slugs: [
      "new-years-balloon-garland-ideas",
      "diy-new-years-decorations-with-paper",
      "paper-star-garland-ideas",
      "january-home-reset-ideas",
    ],
    startHereSlug: "new-years-balloon-garland-ideas",
    startHereLabel: "Start with the balloon garland",
    guideEyebrow: "Your guide to the New Year",
    guideHeading: "Start with these lists",
    guideText:
      "Four lists for the turn of the year — the party backdrop, paper decorations on a budget, a star garland, and a fresh January reset.",
  },
};
export const CURRENT_SEASON = "newyear";

/** Truncate a string to `max` characters without cutting mid-word. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
