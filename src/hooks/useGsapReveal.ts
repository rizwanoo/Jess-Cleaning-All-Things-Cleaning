import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(containerRef: RefObject<HTMLElement | null>, triggerKey: string) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroItems = root.querySelectorAll('[data-hero-reveal]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      const heroParallax = root.querySelector('[data-hero-parallax]');
      if (heroParallax) {
        gsap.to(heroParallax, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroParallax,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const revealItems = root.querySelectorAll('[data-scroll-reveal]');
      revealItems.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, [containerRef, triggerKey]);
}
