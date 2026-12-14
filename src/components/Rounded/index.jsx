"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "@/components/Magnetic";
import styles from "./style.module.css";

// Rounded pill button: magnetic + colored "bubble" that slides up from the bottom on hover.
export default function Rounded({ children, backgroundColor = "#C65A33", className = "", ...attributes }) {
  const circle = useRef(null);
  const timeline = useRef(null);
  const timeoutId = useRef(null);

  useEffect(() => {
    timeline.current = gsap
      .timeline({ paused: true })
      .to(circle.current, { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" }, "enter")
      .to(circle.current, { top: "-150%", width: "125%", duration: 0.25 }, "exit");
  }, []);

  const manageMouseEnter = () => {
    if (timeoutId.current) clearTimeout(timeoutId.current);
    timeline.current.tweenFromTo("enter", "exit");
  };
  const manageMouseLeave = () => {
    timeoutId.current = setTimeout(() => {
      timeline.current.play();
    }, 300);
  };

  return (
    <Magnetic>
      <div
        className={`${styles.roundedButton} ${className}`}
        onMouseEnter={manageMouseEnter}
        onMouseLeave={manageMouseLeave}
        {...attributes}
      >
        {children}
        <div ref={circle} style={{ backgroundColor }} className={styles.circle}></div>
      </div>
    </Magnetic>
  );
}
