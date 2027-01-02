import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav-items";
import { NavLink } from "./NavLink";
import logoMark from "@/assets/logo/velvet-mind-mark.webp";

/** Moves keyboard focus past the nav bar, into the page on show. */
const skipToContent = (): void => {
  const main = Array.from(document.querySelectorAll("main")).find(
    (el) => !el.closest("[inert]"),
  );
  if (!main) return;
  main.tabIndex = -1;
  main.style.outline = "none";
  main.focus();
};

/**
 * Floating glass nav bar, mounted once in App above the sliding pages. Only the
 * bar and its menu take clicks; the space around them passes through to the page.
 */
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobileMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6 lg:top-4">
      <button
        type="button"
        onClick={skipToContent}
        className="glass-strong pointer-events-auto sr-only rounded-full px-5 py-2 text-sm font-medium text-primary focus:not-sr-only focus:absolute focus:left-6 focus:top-full focus:mt-2 focus:px-5 focus:py-2"
      >
        Skip to content
      </button>
      <div className="glass pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pl-2 pr-3 lg:h-16 lg:pl-3 lg:pr-8">
        {/* Logo, on a velvet oval so the gold stands out from the pale bar */}
        <Link
          to="/"
          className="flex h-12 w-20 items-center justify-center rounded-[50%] bg-deep-plum lg:h-14 lg:w-24"
          aria-label="The Velvet Mind, home"
        >
          <img src={logoMark} alt="" width={148} height={144} className="h-10 w-auto lg:h-12" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.label} to={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="rounded-full p-2 text-foreground lg:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="glass-strong pointer-events-auto mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-5xl animate-fade-in overflow-y-auto rounded-3xl p-3 lg:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className="block rounded-2xl px-4 py-3 text-base"
              activeClassName="bg-primary/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
