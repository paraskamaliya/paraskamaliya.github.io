"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./style.module.css";

export default function CursorDot() {
  const dot = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const xTo = gsap.quickTo(dot.current, "left", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(dot.current, "top", { duration: 0.35, ease: "power3" });
    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const interactive = 'a, button, [class*="roundedButton"], [class*="project"]';
    const onOver = (e) => {
      gsap.to(dot.current, { scale: e.target.closest(interactive) ? 3 : 1, duration: 0.3 });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return <div ref={dot} className={styles.dot}></div>;
}
