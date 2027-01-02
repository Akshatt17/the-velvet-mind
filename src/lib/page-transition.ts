import { NAV_ITEMS } from "@/lib/nav-items";

/** One mounted page. `slot` is its place in the nav bar, null when not in it. */
export interface Pane {
  path: string;
  slot: number | null;
  /** Vertical offset (px) that holds a leaving page where it was scrolled to. */
  top: number;
}

export interface Stage {
  panes: readonly Pane[];
  /** Path of the page being shown or moved to. */
  active: string;
  mode: "idle" | "slide" | "fade";
  /** Window scroll to apply when this stage mounts; null leaves it alone. */
  scroll: number | null;
}

const SLIDE_SECONDS = 0.9;
const EXTRA_SLIDE_SECONDS = 0.4;
const MAX_SLIDE_SECONDS = 2.1;
export const FADE_SECONDS = 0.6;

/** Trailing slashes reach the same route, so they must share a slot too. */
export const normalizePath = (path: string): string =>
  path.replace(/\/+$/, "") || "/";

export const slotOf = (path: string): number | null => {
  const slot = NAV_ITEMS.findIndex((item) => item.href === path);
  return slot === -1 ? null : slot;
};

/** Longer jumps take longer overall but pass each page faster. */
export const slideSeconds = (slots: number): number =>
  Math.min(
    SLIDE_SECONDS + EXTRA_SLIDE_SECONDS * Math.max(slots - 1, 0),
    MAX_SLIDE_SECONDS,
  );

export const settledStage = (
  path: string,
  scroll: number | null = null,
): Stage => ({
  panes: [{ path, slot: slotOf(path), top: 0 }],
  active: path,
  mode: "idle",
  scroll,
});

/**
 * Works out which pages to mount for a move to `path`. Between nav bar pages,
 * every page from the current position to the target is mounted so the slide
 * passes through them; any other move crossfades. `position` may be fractional
 * when a slide is interrupted.
 */
export const planStage = (
  current: Stage,
  path: string,
  position: number,
  scrollY: number,
): Stage => {
  const slot = slotOf(path);
  const from = current.panes.find((pane) => pane.path === current.active);
  const mounted = current.panes.find((pane) => pane.path === path);
  // Turning back mid-slide returns to where that page was scrolled.
  const scroll = Math.max(0, -(mounted?.top ?? 0));
  const shift = scroll - scrollY;
  const hold = (pane: Pane): Pane => ({ ...pane, top: pane.top + shift });
  const target: Pane = { path, slot, top: 0 };

  if (slot !== null && from && from.slot !== null) {
    const first = Math.min(Math.floor(position), slot);
    const last = Math.max(Math.ceil(position), slot);
    const panes = NAV_ITEMS.slice(first, last + 1).map((item, i): Pane => {
      if (item.href === path) return target;
      const existing = current.panes.find((pane) => pane.path === item.href);
      return existing
        ? hold(existing)
        : { path: item.href, slot: first + i, top: scroll };
    });
    return { panes, active: path, mode: "slide", scroll };
  }

  const leaving = current.panes.filter((pane) =>
    pane.path !== path &&
    (from?.slot === null
      ? pane.path === from.path
      : pane.slot !== null && Math.abs(pane.slot - position) < 1),
  );
  return { panes: [...leaving.map(hold), target], active: path, mode: "fade", scroll };
};
