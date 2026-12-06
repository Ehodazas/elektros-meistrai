import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * Scroll-reveal for elements marked with `data-reveal` (stagger via `style={stagger(i)}`).
 *
 * An element is revealed once its top has reached the lower part of the viewport –
 * including elements that were scrolled past quickly (fast flings, anchor jumps), so
 * nothing can stay invisible above the viewport. Content is only hidden after this hook
 * runs and when the user has not asked for reduced motion.
 */
export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("reveal-ready");

    const pending = new Set<Element>();
    // setTimeout rather than requestAnimationFrame: rAF is paused in hidden/background
    // views, which would leave content invisible until the next scroll.
    let timer = 0;

    const check = () => {
      timer = 0;
      const limit = window.innerHeight * 0.92;
      // Measuring an element inside a `.defer-render` block forces the browser to lay that block out,
      // so test the page block's own box first and only look inside the ones that have been reached.
      const reached = new Map<Element, boolean>();
      const blockReached = (el: Element) => {
        const block = el.closest("main > div > *") ?? el;
        let r = reached.get(block);
        if (r === undefined) reached.set(block, (r = block.getBoundingClientRect().top < window.innerHeight));
        return r;
      };
      for (const el of pending) {
        if (!blockReached(el)) continue;
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-visible");
          pending.delete(el);
        }
      }
    };
    const schedule = () => {
      if (!timer) timer = window.setTimeout(check, 50);
    };
    const collect = () => {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => pending.add(el));
      schedule();
    };

    const start = window.setTimeout(collect, 0);
    // Safety net for layout changes without a scroll event (accordions opening, images
    // loading above) – cheap, and only runs while something is still waiting.
    const poll = window.setInterval(() => {
      if (pending.size > 0) check();
    }, 400);
    const mo = new MutationObserver(collect);
    mo.observe(document.getElementById("turinys") ?? document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      clearTimeout(start);
      clearInterval(poll);
      clearTimeout(timer);
      mo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);
}
