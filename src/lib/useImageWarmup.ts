import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Below-the-fold photos start as loading="lazy" so they never compete with the hero (LCP).
 * Once the page has loaded and the browser is idle, the rest of this page's photos are
 * fetched too, so they are ready before the visitor scrolls to them – even on a fast fling.
 * Skipped when the visitor has data saving turned on.
 */
export function useImageWarmup() {
  const { pathname } = useLocation();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let timer = 0;
    const warm = () => {
      timer = window.setTimeout(() => {
        document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((img) => {
          // Skip images hidden at this breakpoint (display: none). checkVisibility() needs no layout.
          if (img.checkVisibility?.() ?? true) img.loading = "eager";
        });
      }, 300);
    };

    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", warm);
    };
  }, [pathname]);
}
