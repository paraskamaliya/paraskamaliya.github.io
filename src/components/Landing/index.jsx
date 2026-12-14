"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_NAME, LOCATION } from "@/data/site";
import styles from "./style.module.css";

export default function Landing() {
  const firstText = useRef(null);
  const secondText = useRef(null);
  const slider = useRef(null);
  const xPercent = useRef(0);
  const direction = useRef(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(slider.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        scrub: 0.25,
        start: 0,
        end: window.innerHeight,
        onUpdate: (e) => (direction.current = e.direction * -1),
      },
      x: "-500px",
    });

    let rafId;
    const animate = () => {
      if (xPercent.current < -100) xPercent.current = 0;
      if (xPercent.current > 0) xPercent.current = -100;
      gsap.set(firstText.current, { xPercent: xPercent.current });
      gsap.set(secondText.current, { xPercent: xPercent.current });
      xPercent.current += 0.1 * direction.current;
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className={styles.landing}>
      <div className={styles.heroBackground}></div>

      <div className={styles.locationPill}>
        <span className={styles.pulse}></span>
        <p>Based in {LOCATION}</p>
      </div>

      <div className={styles.description}>
        <p className={styles.index}>01 —</p>
        <p>
          Full-Stack <span className="serif">Engineer</span>
        </p>
        <p>building with AI</p>
        <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 7l10 10M17 7v10H7" />
        </svg>
      </div>

      <div className={styles.sliderContainer}>
        <div ref={slider} className={styles.slider}>
          <p ref={firstText}>
            {SITE_NAME} — <span className={styles.outline}>{SITE_NAME}</span> —{" "}
          </p>
          <p ref={secondText}>
            {SITE_NAME} — <span className={styles.outline}>{SITE_NAME}</span> —{" "}
          </p>
        </div>
      </div>
    </section>
  );
}
