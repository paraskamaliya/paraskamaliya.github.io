"use client";
import { useEffect, useRef, cloneElement } from "react";
import gsap from "gsap";

// Move the native control, without adding wrappers that change its layout.
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const xTo = gsap.quickTo(el, "x", {
          duration: 0.7,
          ease: "elastic.out(1, 0.5)",
        });
        const yTo = gsap.quickTo(el, "y", {
          duration: 0.7,
          ease: "elastic.out(1, 0.5)",
        });
        const limit = (v) => Math.max(-14, Math.min(14, v));
        const onMove = (event) => {
          if (event.pointerType === "touch" || el.matches(":focus-visible"))
            return;
          const { left, top, width, height } = el.getBoundingClientRect();
          // Remove our translation from the bounds to prevent hover feedback/jitter.
          const x = Number(gsap.getProperty(el, "x"));
          const y = Number(gsap.getProperty(el, "y"));
          xTo(limit((event.clientX - (left - x + width / 2)) * strength));
          yTo(limit((event.clientY - (top - y + height / 2)) * strength));
        };
        const reset = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", reset);
        el.addEventListener("focusin", reset);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", reset);
          el.removeEventListener("focusin", reset);
        };
      },
    );
    // Reverts transforms and kills tweens on unmount or a preference change.
    return () => media.revert();
  }, [strength]);
  return cloneElement(children, { ref, "data-magnetic": "" });
}
