/** Public profile and booking addresses. An empty value keeps its link hidden. */
export const SITE_LINKS: Readonly<
  Record<"instagram" | "x" | "youtube" | "booking", string>
> = {
  instagram: "https://www.instagram.com/drquinnical/",
  x: "https://x.com/drb_niks23",
  youtube: "https://www.youtube.com/@drquinnical",
  /** Dr. Niharika's page on her online consultation platform. */
  booking: "https://app.imperfectly.co/expert/dr-niharika-bhaskar",
};

export const SITE_CREDIT = {
  name: "Akshatt Tayal",
  href: "https://github.com/Akshatt17",
} as const;
