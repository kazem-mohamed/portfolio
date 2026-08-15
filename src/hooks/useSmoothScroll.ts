import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Module-level handle so nav links (outside this hook's component) can
 * drive the same eased scroll instead of fighting it with a separate
 * native scrollIntoView animation.
 */
let activeLenis: Lenis | null = null;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, { duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Replaces native scroll with an eased one so section transitions feel
 * cinematic instead of instant, and scroll-driven sections (Marquee,
 * the stacking Project cards) settle smoothly instead of stopping dead
 * the moment the user's input stops. Lenis still drives real
 * window.scrollY via requestAnimationFrame, so every existing
 * scroll-position listener (the raw 'scroll' handler in MarqueeSection,
 * Framer Motion's useScroll in About/Price/Projects) keeps working
 * unmodified.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    activeLenis = lenis;

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      activeLenis = null;
    };
  }, []);
}
