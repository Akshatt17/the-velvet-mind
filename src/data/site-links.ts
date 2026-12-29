/** Public profile and booking addresses. An empty value keeps its link hidden. */
export const SITE_LINKS = {
  instagram: "",
  x: "",
  youtube: "",
  /** Dr. Niharika's page on her online consultation platform. */
  booking: "",
} as const satisfies Record<string, string>;

export const SITE_CREDIT = {
  name: "Akshatt Tayal",
  href: "https://github.com/Akshatt17",
} as const;
