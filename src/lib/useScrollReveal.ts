import { useEffect, useState, type RefObject } from "react";

export type RevealState = "static" | "hidden" | "shown";

/**
 * Scroll reveal as progressive enhancement. The element is rendered visible ("static") on the
 * server and on first paint, so content never depends on JavaScript to show up. After mount,
 * only elements still below the fold are hidden, then shown once they scroll into view.
 */
export function useScrollReveal(ref: RefObject<HTMLElement | null>): RevealState {
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("shown");
        observer.disconnect();
      },
      /*
       * The huge top margin makes everything above the viewport count as visible, so an element
       * that was jumped over (End key, anchor link) is not left hidden further up the page.
       */
      { rootMargin: "100000px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return state;
}
