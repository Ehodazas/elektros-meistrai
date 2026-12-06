import { useEffect, useState } from "react";
import { useLocation } from "react-router";

/**
 * Home page: false while the hero button is on screen, so the header and the sticky phone bar
 * do not repeat it. Every other page: always true.
 */
export function usePastHero(): boolean {
  const home = useLocation().pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  return !home || scrolled;
}
