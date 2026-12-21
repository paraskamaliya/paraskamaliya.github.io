"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import Menu from "@/components/Menu";
import { OPEN_EVENT } from "@/components/CommandPalette";
import { FIRST_NAME, LAST_NAME } from "@/data/site";
import styles from "./style.module.css";

export default function Header() {
  const path = usePathname().replace(/\/$/, "");
  const [isActive, setIsActive] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y > 90 && Math.abs(y - last) < 6) return;
      setHidden(y > 90 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the menu is open
  useEffect(() => {
    if (isActive) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => window.__lenis?.start();
  }, [isActive]);

  return (
    <>
      <header className={styles.home} data-hidden={hidden && !isActive}>
        <Magnetic>
          <Link href="/" className={styles.logo}>
            <p className={styles.copyright}>©</p>
            <span>{FIRST_NAME} {LAST_NAME}</span>
          </Link>
        </Magnetic>
        <nav className={styles.nav}>
          {[
            ["Work", "/work"],
            ["About", "/about"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Magnetic key={href}>
              <div className={styles.el}>
                <Link href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
                <div className={styles.indicator}></div>
              </div>
            </Magnetic>
          ))}
          <Magnetic>
            <button
              className={styles.paletteButton}
              onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
              aria-label="Open command palette"
            >
              {isMac ? "⌘K" : "Ctrl K"}
            </button>
          </Magnetic>
        </nav>
        <ThemeButton />
      </header>

      <motion.div
        className={styles.burgerWrapper}
        animate={{ scale: hidden || isActive ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <Magnetic>
          <button
            aria-label={isActive ? "Close menu" : "Menu"}
            aria-expanded={isActive}
            className={styles.burger}
            onClick={() => setIsActive(!isActive)}
          >
            <div
              className={`${styles.bounds} ${isActive ? styles.burgerActive : ""}`}
            ></div>
          </button>
        </Magnetic>
      </motion.div>

      <AnimatePresence mode="wait">
        {isActive && <Menu closeMenu={() => setIsActive(false)} />}
      </AnimatePresence>
    </>
  );
}

function ThemeButton() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  function toggle() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem('theme', theme); } catch {}
  }
  return <button className={styles.theme} onClick={toggle} aria-label="Dark mode" aria-pressed={dark} title="Toggle theme">
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>
    </svg>
  </button>;
}
