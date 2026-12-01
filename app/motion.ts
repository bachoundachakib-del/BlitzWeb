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
        .fromTo(".hero-photo", { opacity: 0.75, y: 18 }, {
          opacity: 1, y: 0, duration: 0.66, clearProps: "opacity,transform",
        }, 0.06)
        .fromTo(".hero-highlight", { scale: 0.97, y: 4 }, {
          scale: 1, y: 0, duration: 0.5, clearProps: "transform",
        }, 0.24)
        .fromTo(".order-toast", { opacity: 0, y: 12, scale: 0.97 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.46, clearProps: "opacity,transform",
        }, 0.44);

      const groups = [
        [".concept-select", ".concept-select button"],
        [".concept-detail", ".concept-detail"],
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
  listRef: RefObject<HTMLOListElement | null>,
  visualRef: RefObject<HTMLElement | null>,
  onActive: (index: number) => void,
) {
  useLayoutEffect(() => {
    const list = listRef.current;
    const visual = visualRef.current;
    if (!list || !visual) return;

    const rows = Array.from(list.children);
    const compact = window.matchMedia("(max-width: 760px)");

    function syncActive() {
      if (!visual) return;
      const height = window.innerHeight;
      const focusLine = compact.matches
        ? Math.min(height - 32, parseFloat(getComputedStyle(visual).top) + visual.offsetHeight + 62)
        : Math.min(400, height * 0.43);

      let active = 0;
      for (const [index, row] of rows.entries()) {
        if (row.getBoundingClientRect().top > focusLine) break;
        active = index;
      }
      onActive(active);
    }

    const trigger = ScrollTrigger.create({
      trigger: list,
      start: "top bottom",
      end: "bottom top",
      onUpdate: syncActive,
      onRefresh: syncActive,
    });
    syncActive();
    return () => trigger.kill();
  }, [listRef, visualRef, onActive]);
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
