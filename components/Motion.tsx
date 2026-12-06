"use client";

// Small client-side touches used across pages. Each one does nothing for visitors who
// asked for reduced motion, and the content reads fine without any of them.
import { useEffect, useRef, useState } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A box that leans a few degrees toward the pointer (mouse only). */
export function Tilt({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || still() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
      el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** A paragraph whose words light up one by one as it scrolls through the view. */
export function LitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(/(\s+)/);
  const count = words.filter(w => w.trim()).length;
  const [lit, setLit] = useState(count); // fully lit until the script runs

  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      setLit(Math.round(p * count));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [count]);

  let n = 0;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) =>
        w.trim() ? (
          <span key={i} style={{ opacity: n++ < lit ? 1 : 0.16, transition: "opacity .4s" }}>
            {w}
          </span>
        ) : (
          w
        ),
      )}
    </p>
  );
}

/** Previous / next buttons for a horizontal strip, found by id. */
export function StripArrows({ target, previous, next }: { target: string; previous: string; next: string }) {
  const step = (dir: number) => {
    const strip = document.getElementById(target);
    const item = strip?.firstElementChild as HTMLElement | null;
    if (!strip || !item) return;
    const rtl = document.documentElement.dir === "rtl";
    strip.scrollBy({ left: dir * (item.offsetWidth + 16) * (rtl ? -1 : 1), behavior: still() ? "auto" : "smooth" });
  };

  return (
    <div className="strip-arrows">
      <button type="button" onClick={() => step(-1)} aria-label={previous}>
        <span className="arrow" aria-hidden="true">
          ←
        </span>
      </button>
      <button type="button" onClick={() => step(1)} aria-label={next}>
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>
    </div>
  );
}
