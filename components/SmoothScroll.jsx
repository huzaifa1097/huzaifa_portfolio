"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

const HEADER_OFFSET = "top 72px";

export default function SmoothScroll({ children }) {
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smoother = reduce
      ? null
      : ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.1 });

    const go = (el, animate) =>
      smoother ? smoother.scrollTo(el, animate, HEADER_OFFSET) : el.scrollIntoView({ behavior: "auto" });

    // Content is transformed by the smoother, so same-page hash links must scroll through it.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href*="#"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      const url = new URL(a.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(url.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      go(el, true);
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);

    const initial = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (initial) requestAnimationFrame(() => go(initial, false));

    return () => document.removeEventListener("click", onClick, true);
  });

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
