"use client";

import { useEffect } from "react";

// Only animate blocks entering from below. The markup is fully visible even
// before hydration, when restoring scroll position, or without JavaScript.
function observeEntrances() {
  const running = new Map<Element, Animation>();
  let skipUntil = 0;
  let resetScroll = 0;
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;

  function finishAll() {
    running.forEach((animation) => animation.cancel());
    running.clear();
  }

  const observer = new IntersectionObserver((entries) => {
    let step = 0;
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (performance.now() < skipUntil || boundingClientRect.top < 0 ||
          target.contains(document.activeElement)) continue;

      const media = target.getAttribute("data-enter") === "media";
      const animation = target.animate(
        [
          { transform: media ? "translateY(26px) scale(.965)" : "translateY(22px)", opacity: media ? .14 : .2 },
          { transform: "none", opacity: 1 },
        ],
        {
          duration: media ? 720 : 640,
          delay: Math.min(step++, 2) * 70,
          easing: "cubic-bezier(.22, .65, .25, 1)",
          fill: "backwards",
        },
      );
      running.set(target, animation);
      animation.onfinish = () => running.delete(target);
    }
  }, { rootMargin: "0px 0px -2px 0px" });

  document.querySelectorAll("main [data-enter]").forEach((node) => {
    if (node.getBoundingClientRect().top >= window.innerHeight - 2) observer.observe(node);
  });

  function onFocus(event: FocusEvent) {
    if (!(event.target instanceof Node)) return;
    for (const [node, animation] of running) {
      if (node.contains(event.target)) animation.finish();
    }
  }

  // Let the browser handle hash, history and focus. Smooth only nearby
  // destinations, so a link to Contact never scrolls through the whole site.
  function onAnchor(event: MouseEvent) {
    if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link?.hash) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    cancelAnimationFrame(resetScroll);
    root.style.scrollBehavior = previousBehavior;
    if (Math.abs(target.getBoundingClientRect().top) > window.innerHeight * 1.65) {
      finishAll();
      skipUntil = performance.now() + 240;
      return;
    }
    root.style.scrollBehavior = "smooth";
    resetScroll = requestAnimationFrame(() => { root.style.scrollBehavior = previousBehavior; });
  }

  document.addEventListener("focusin", onFocus);
  document.addEventListener("click", onAnchor);
  return () => {
    observer.disconnect();
    finishAll();
    cancelAnimationFrame(resetScroll);
    root.style.scrollBehavior = previousBehavior;
    document.removeEventListener("focusin", onFocus);
    document.removeEventListener("click", onAnchor);
  };
}

export function RevealObserver() {
  useEffect(() => {
    const markers = document.querySelectorAll(".hili.reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !window.IntersectionObserver) {
      markers.forEach((marker) => marker.classList.add("in"));
      return;
    }
    const ink = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("in");
        ink.unobserve(target);
      }
    }, { threshold: .12, rootMargin: "0px 0px -8% 0px" });
    markers.forEach((marker) => ink.observe(marker));

    const stop = observeEntrances();
    function finish() {
      stop();
      ink.disconnect();
      markers.forEach((marker) => marker.classList.add("in"));
    }
    reduce.addEventListener("change", finish, { once: true });
    return () => {
      reduce.removeEventListener("change", finish);
      ink.disconnect();
      stop();
    };
  }, []);

  return null;
}
