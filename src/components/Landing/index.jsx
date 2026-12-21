"use client";
import { useRef } from "react";
import Magnetic from "@/components/Magnetic";
import Link from "next/link";
import { LOCATION, SITE_NAME } from "@/data/site";
import styles from "./style.module.css";

export default function Landing() {
  const studio = useRef(null);
  function move(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    studio.current.style.translate = ((event.clientX - rect.left) / rect.width - .5) * 18 + 'px';
  }
  return (
    <section className={styles.landing} onPointerMove={move} onPointerLeave={() => studio.current.style.translate = "0px"}>
      <h1 className={styles.name}>{SITE_NAME}</h1>
      <div ref={studio} className={styles.studio} aria-hidden="true">
        <div className={styles.portrait} />
      </div>
      <div className={styles.caption}>
        <p>Full-stack engineer<br />building with AI.</p>
        <span>{LOCATION}</span>
      </div>
      <Magnetic><Link className={styles.work} href="/work/">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M3 3L43 43M10 43H43V10" />
        </svg>
        <span>Explore work</span>
      </Link></Magnetic>
    </section>
  );
}
