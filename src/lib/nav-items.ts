export interface NavItem {
  label: string;
  href: string;
}

/**
 * The nav bar pages, left to right. PageStage slides between pages in this
 * order, so reordering the bar also reorders the slides.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Articles", href: "/articles" },
  { label: "Tools", href: "/tools" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];
