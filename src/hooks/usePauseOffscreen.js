import { useEffect } from 'react';

/**
 * Marks every <section> inside `rootRef` with data-offscreen="true" while it is out of
 * view. CSS then pauses all animations inside it (marquees, aurora glows, pings…), so
 * only what the visitor can actually see costs any work. Watches for sections added
 * later (lazy-loaded routes).
 */
export const usePauseOffscreen = (rootRef) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.dataset.offscreen = e.isIntersecting ? 'false' : 'true';
      },
      { rootMargin: '200px 0px' },
    );
    const seen = new WeakSet();
    const scan = () => {
      root.querySelectorAll('section').forEach((s) => {
        if (!seen.has(s)) {
          seen.add(s);
          io.observe(s);
        }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [rootRef]);
};
