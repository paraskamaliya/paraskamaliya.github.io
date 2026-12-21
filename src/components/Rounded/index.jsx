"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Magnetic from "@/components/Magnetic";
import styles from "./style.module.css";

export default function Rounded({
  children,
  href,
  borderless = false,
  backgroundColor = "#a84a26",
  className = "",
  ...attributes
}) {
  const circle = useRef(null);
  const timeline = useRef(null);
  const timeoutId = useRef(null);
  const Tag = href ? (href.startsWith("/") ? Link : "a") : "button";
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        timeline.current = gsap
          .timeline({ paused: true })
          .to(
            circle.current,
            { top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" },
            "enter",
          )
          .to(
            circle.current,
            { top: "-150%", width: "125%", duration: 0.25 },
            "exit",
          );
        return () => {
          clearTimeout(timeoutId.current);
          timeline.current = null;
        };
      },
    );
    return () => {
      clearTimeout(timeoutId.current);
      media.revert();
    };
  }, []);
  return (
    <Magnetic>
      <Tag
        {...(href ? { href } : { type: "button" })}
        {...attributes}
        className={[
          styles.roundedButton,
          className,
          borderless ? styles.borderless : "",
        ].join(" ")}
        onMouseEnter={() => {
          clearTimeout(timeoutId.current);
          timeline.current?.tweenFromTo("enter", "exit");
        }}
        onMouseLeave={() => {
          timeoutId.current = setTimeout(() => timeline.current?.play(), 300);
        }}
      >
        <span className={styles.label}>{children}</span>
        <span
          ref={circle}
          aria-hidden="true"
          style={{ backgroundColor }}
          className={styles.circle}
        />
      </Tag>
    </Magnetic>
  );
}
