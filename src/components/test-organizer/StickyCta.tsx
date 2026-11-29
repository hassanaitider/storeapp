"use client";

import { useEffect, useState } from "react";

/**
 * Mobile sticky CTA. Hides while the order form or the site footer is on
 * screen so it never covers them.
 */
export function StickyCta({ label, targetId = "commander" }: { label: string; targetId?: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets: Element[] = [];
    const order = document.getElementById(targetId);
    const footer = document.querySelector("footer");
    if (order) targets.push(order);
    if (footer) targets.push(footer);
    if (!targets.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Set<Element>();
    // -80px bottom margin ≈ bar height: hide only once a target reaches the bar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setHidden(visible.size > 0);
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 bg-white/95 p-3 shadow-[0_-2px_12px_rgba(0,0,0,0.08)] transition-transform duration-200 md:hidden ${
        hidden ? "pointer-events-none translate-y-full" : "translate-y-0"
      }`}
    >
      <a
        href={`#${targetId}`}
        tabIndex={hidden ? -1 : 0}
        className="flex w-full items-center justify-center rounded-xl bg-[var(--accent)] py-3.5 text-base font-bold text-white"
      >
        {label}
      </a>
    </div>
  );
}
