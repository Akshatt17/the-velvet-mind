import { memo, useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { animate } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PageArrivalContext } from "@/hooks/usePageArrival";
import {
  FADE_SECONDS,
  normalizePath,
  planStage,
  settledStage,
  slideSeconds,
  slotOf,
} from "@/lib/page-transition";
import type { Stage } from "@/lib/page-transition";
import { cn } from "@/lib/utils";

interface PageStageProps {
  /** Renders the routes for one path. Must be a stable component. */
  page: ComponentType<{ path: string }>;
}

/** React 18 has no typed `inert` prop; the empty string sets the attribute. */
const INERT = { inert: "", "aria-hidden": true };

/**
 * Moves page content over the fixed scene. Nav bar pages sit side by side in
 * nav order and slide horizontally, passing through the pages in between; other
 * pages crossfade. The page being opened is always in normal flow, so window
 * scrolling works as usual, while leaving pages are held in place around it.
 */
const PageStage = ({ page }: PageStageProps) => {
  const path = normalizePath(useLocation().pathname);
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>(() => settledStage(path));
  const [arrived, setArrived] = useState(false);

  const elements = useRef(new Map<string, HTMLDivElement>());
  /** Horizontal position in nav slots; fractional while sliding. */
  const position = useRef(slotOf(path) ?? 0);

  const paint = useCallback((current: Stage, fade: number) => {
    current.panes.forEach((pane) => {
      const el = elements.current.get(pane.path);
      if (!el) return;
      const offset = pane.slot === null ? 0 : pane.slot - position.current;
      el.style.transform = offset === 0 ? "" : `translate3d(${offset * 100}%, 0, 0)`;
      const opacity = pane.path === current.active ? fade : 1 - fade;
      el.style.opacity = current.mode === "fade" ? String(opacity) : "";
    });
  }, []);

  // Each move sets its own scroll position, so the browser must not.
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  // Runs before paint, so the old page never flashes at the new scroll position.
  useLayoutEffect(() => {
    if (path === stage.active) return;
    setArrived(true);
    setStage(
      reducedMotion
        ? settledStage(path, 0)
        : planStage(stage, path, position.current, window.scrollY),
    );
  }, [path, stage, reducedMotion]);

  useLayoutEffect(() => {
    const slot = slotOf(stage.active);
    if (stage.scroll !== null) {
      window.scrollTo({ top: stage.scroll, behavior: "instant" });
    }
    if (stage.mode === "idle") {
      if (slot !== null) position.current = slot;
      paint(stage, 1);
      return;
    }

    // Stopping an animation makes it report one last value, which must not move
    // the pages once a newer stage has taken over.
    let live = true;
    const settle = () =>
      setStage((current) => (current === stage ? settledStage(stage.active) : current));

    if (stage.mode === "slide" && slot !== null) {
      const start = position.current;
      paint(stage, 1);
      const controls = animate(start, slot, {
        duration: slideSeconds(Math.abs(slot - start)),
        ease: [0.45, 0, 0.2, 1],
        onUpdate: (value) => {
          if (!live) return;
          position.current = value;
          paint(stage, 1);
        },
        onComplete: settle,
      });
      return () => {
        live = false;
        controls.stop();
      };
    }

    if (slot !== null) position.current = slot;
    paint(stage, 0);
    const controls = animate(0, 1, {
      duration: FADE_SECONDS,
      ease: "easeInOut",
      onUpdate: (value) => {
        if (live) paint(stage, value);
      },
      onComplete: settle,
    });
    return () => {
      live = false;
      controls.stop();
    };
  }, [stage, paint]);

  return (
    <PageArrivalContext.Provider value={arrived}>
      <div
        className={cn(
          "relative z-10 min-h-screen",
          stage.mode !== "idle" && "overflow-hidden",
        )}
      >
        {stage.panes.map((pane) => {
          const active = pane.path === stage.active;
          return (
            <div
              key={pane.path}
              ref={(el) => {
                if (el) elements.current.set(pane.path, el);
                else elements.current.delete(pane.path);
              }}
              className={active ? "relative" : "absolute inset-x-0"}
              style={{ top: pane.top }}
              {...(active ? {} : INERT)}
            >
              <PageContent page={page} path={pane.path} />
            </div>
          );
        })}
      </div>
    </PageArrivalContext.Provider>
  );
};

/** Memoized so moving between pages never re-renders the ones already mounted. */
const PageContent = memo(
  ({ page: Page, path }: PageStageProps & { path: string }) => <Page path={path} />,
);
PageContent.displayName = "PageContent";

export default PageStage;
