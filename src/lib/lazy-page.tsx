import { Suspense, lazy, useState } from "react";
import type { ComponentType } from "react";
import PageLoadError from "@/components/PageLoadError";

type PageModule = { default: ComponentType };

export interface LazyPage {
  (): JSX.Element;
  preload: () => Promise<void>;
}

/**
 * A page whose code downloads separately from the front page. Once `preload`
 * has finished it renders immediately, without a Suspense pause, so sliding
 * between pages never shows an empty one.
 */
export const lazyPage = (load: () => Promise<PageModule>): LazyPage => {
  let loaded: ComponentType | null = null;
  const loadOnce = async (): Promise<PageModule> => {
    const module = await load();
    loaded = module.default;
    return module;
  };
  const Lazy = lazy(() =>
    loadOnce().catch((): PageModule => ({ default: PageLoadError })),
  );

  const Page = () => {
    // Chosen once per mount, so a page never remounts when its code arrives.
    const [Component] = useState<ComponentType>(() => loaded ?? Lazy);
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <Component />
      </Suspense>
    );
  };

  return Object.assign(Page, {
    preload: async () => {
      await loadOnce();
    },
  });
};

/**
 * Runs `task` once the page has loaded and had `delay` ms to itself, so it never
 * competes with what the visitor is waiting to see. Returns a cancel function.
 */
export const afterLoad = (task: () => void, delay: number): (() => void) => {
  let timer: number | undefined;
  const schedule = () => {
    timer = window.setTimeout(task, delay);
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    window.clearTimeout(timer);
  };
};
