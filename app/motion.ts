"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const motionAllowed = "(prefers-reduced-motion: no-preference)";
const desktopMotion = `(min-width: 761px) and ${motionAllowed}`;

export function useLandingMotion(mainRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const motion = gsap.matchMedia();
    motion.add(motionAllowed, () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".hero-copy > *", { opacity: 0.6, y: 18 }, {
          opacity: 1, y: 0, duration: 0.58, stagger: 0.075, clearProps: "opacity,transform",
        })
        .fromTo(".hero-photo", { opacity: 0.75 }, {
          opacity: 1, duration: 0.66, clearProps: "opacity",
        }, 0.06)
        .fromTo(".hero-highlight", { scale: 0.97, y: 4 }, {
          scale: 1, y: 0, duration: 0.5, clearProps: "transform",
        }, 0.24)
        .fromTo(".hero-title-outline path", { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, duration: 0.72, clearProps: "strokeDashoffset",
        }, 0.18);

      const groups = [
        [".concept-select", ".concept-select button"],
        [".section-heading", ".section-heading > *"],
        [".product-grid", ".product-grid > *"],
        [".pricing-panel", ".pricing-panel"],
        ...Array.from(main.querySelectorAll("[data-scroll-reveal]"), (group) => [
          group,
          Array.from(group.children).filter((child) => child.getAttribute("aria-hidden") !== "true"),
        ] as const),
      ] as const;

      for (const [trigger, targets] of groups) {
        gsap.fromTo(targets, { opacity: 0.65, y: 20 }, {
          opacity: 1,
          y: 0,
          duration: 0.56,
          stagger: 0.055,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger, start: "top 93%", once: true },
        });
      }
    }, main);

    motion.add(desktopMotion, () => {
      gsap.fromTo(".hero-photo img", { scale: 1.08, yPercent: 0 }, {
        scale: 1.08,
        yPercent: 3.5,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.45 },
      });
    }, main);

    return () => motion.revert();
  }, [mainRef]);
}

export function useDropdownMotion(panelRef: RefObject<HTMLDivElement | null>, open: boolean) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const motion = gsap.matchMedia();
    motion.add(motionAllowed, () => {
      const timeline = gsap.timeline({
        paused: true,
        onReverseComplete: () => { panel.style.removeProperty("display"); },
      });
      timeline
        .fromTo(panel, { opacity: 0, y: -9 }, { opacity: 1, y: 0, duration: 0.23, ease: "power2.out" })
        .fromTo(panel.children, { y: -4 }, { y: 0, duration: 0.2, ease: "power2.out", stagger: 0.025 }, 0.04);

      timeline.progress(panel.dataset.open === "true" ? 1 : 0);
      if (panel.dataset.open === "true") panel.style.display = "grid";
      timelineRef.current = timeline;

      return () => {
        timelineRef.current = null;
        panel.style.removeProperty("display");
      };
    });
    return () => motion.revert();
  }, [panelRef]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const timeline = timelineRef.current;
    if (!panel || !timeline) return;

    if (open) {
      panel.style.display = "grid";
      timeline.timeScale(1).play();
    } else if (timeline.progress() > 0) {
      timeline.timeScale(1.65).reverse();
    } else {
      timeline.pause();
      panel.style.removeProperty("display");
    }
  }, [open, panelRef]);
}

export function useServiceScroll(
  stageRef: RefObject<HTMLDivElement | null>,
  listRef: RefObject<HTMLOListElement | null>,
  count: number,
  onActive: (index: number) => void,
) {
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const list = listRef.current;
    if (!stage || !list || count < 3) return;

    const motion = gsap.matchMedia();
    motion.add(`(min-width: 900px) and (min-height: 450px) and ${motionAllowed}`, () => {
      stage.dataset.pinned = "true";
      const last = count - 1;
      let active = -1;
      const reveal = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate(this: gsap.core.Timeline) {
          const index = Math.round(this.progress() * last);
          if (index === active) return;
          active = index;
          onActive(index);
        },
        scrollTrigger: {
          trigger: stage,
          start: () => {
            const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 70;
            return `top ${header}px`;
          },
          end: () => `+=${last * gsap.utils.clamp(105, 180, window.innerHeight * 0.21)}`,
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .fromTo(list, { y: 0 }, { y: 0, duration: 1 })
        .to(list, {
          y: () => -(list.firstElementChild?.getBoundingClientRect().height ?? 0) * (last - 1),
          duration: last - 1,
        });
      triggerRef.current = reveal.scrollTrigger ?? null;
      return () => {
        delete stage.dataset.pinned;
        triggerRef.current = null;
      };
    });
    return () => motion.revert();
  }, [stageRef, listRef, count, onActive]);

  return (index: number) => {
    const trigger = triggerRef.current;
    if (!trigger) {
      onActive(index);
      return;
    }

    const target = trigger.start + (trigger.end - trigger.start) * (index / (count - 1));
    window.scrollTo({ top: Math.min(target, trigger.end - 1), behavior: "smooth" });
  };
}

export function useContentMotion(
  scopeRef: RefObject<HTMLElement | null>,
  selection: string | boolean,
  selector: string,
) {
  const previous = useRef(selection);

  useLayoutEffect(() => {
    if (previous.current === selection) return;
    previous.current = selection;

    const scope = scopeRef.current;
    if (selection === false || !scope?.getClientRects().length) return;

    const motion = gsap.matchMedia();
    motion.add(motionAllowed, () => {
      const elements = scope.querySelectorAll(selector);
      if (!elements.length) return;

      gsap.fromTo(elements, { opacity: 0.6, y: 7 }, {
        opacity: 1,
        y: 0,
        duration: 0.29,
        stagger: 0.032,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
      ScrollTrigger.refresh(true);
    });
    return () => motion.revert();
  }, [scopeRef, selection, selector]);
}

export function useShowcaseProgress(
  panelRef: RefObject<HTMLDivElement | null>,
  ringRef: RefObject<SVGCircleElement | null>,
  active: number,
  playing: boolean,
  onComplete: () => void,
) {
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const playingRef = useRef(playing);
  const visibleRef = useRef(false);

  useLayoutEffect(() => {
    playingRef.current = playing;
    tweenRef.current?.paused(!playing || !visibleRef.current);
  }, [playing]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const ring = ringRef.current;
    if (!panel || !ring) return;

    ScrollTrigger.refresh(true);
    const motion = gsap.matchMedia();
    motion.add(motionAllowed, () => {
      visibleRef.current = false;
      const tween = gsap.fromTo(ring, { strokeDashoffset: 100 }, {
        strokeDashoffset: 0, duration: 6.5, ease: "none", paused: true, onComplete,
      });
      tweenRef.current = tween;
      const observer = new IntersectionObserver(([entry]) => {
        visibleRef.current = entry.intersectionRatio >= 0.35;
        tween.paused(!playingRef.current || !visibleRef.current);
      }, { threshold: 0.35 });
      observer.observe(panel);

      return () => {
        observer.disconnect();
        tweenRef.current = null;
        visibleRef.current = false;
      };
    });
    return () => motion.revert();
  }, [active, onComplete, panelRef, ringRef]);
}

export function animateDialogEntrance(dialog: HTMLDialogElement) {
  if (!window.matchMedia(motionAllowed).matches) return;

  gsap.fromTo(dialog, { opacity: 0.65, y: 12, scale: 0.985 }, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.31,
    ease: "power3.out",
    overwrite: true,
    clearProps: "opacity,transform",
  });
}
