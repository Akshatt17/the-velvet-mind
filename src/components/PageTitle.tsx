import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import pageTitles from "virtual:page-titles";
import { normalizePath } from "@/lib/page-transition";

/**
 * Keeps the tab title and the canonical address in step with the page on show,
 * since moving between pages does not load a new document. Phones share the
 * canonical address, so a stale one would send people to the wrong page. Also
 * reads the new title out to screen readers after each move.
 */
const PageTitle = () => {
  const path = normalizePath(useLocation().pathname);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const known = pageTitles[path];
    const title = known ?? "Page not found | The Velvet Mind";
    // The first page is read out by the browser itself.
    if (document.title !== title) setAnnouncement(title);
    document.title = title;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!known) {
      canonical?.remove();
      return;
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${window.location.origin}${import.meta.env.BASE_URL}${path.slice(1)}`;
  }, [path]);

  return (
    <p aria-live="polite" className="sr-only">
      {announcement}
    </p>
  );
};

export default PageTitle;
