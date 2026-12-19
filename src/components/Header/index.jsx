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
  const home = usePathname() === "/";
  const [isActive, setIsActive] = useState(false);
  const [showBurger, setShowBurger] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  useEffect(() => {
    const onScroll = () =>
      setShowBurger(window.scrollY > window.innerHeight * 0.9);
    onScroll();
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
      <header className={home ? styles.home : styles.header}>
        <Magnetic>
          <Link href="/" className={styles.logo}>
            <p className={styles.copyright}>©</p>
            {home ? (
              <span>
                {FIRST_NAME} {LAST_NAME}
              </span>
            ) : (
              <div className={styles.name}>
                <p className={styles.codeBy}>Code by</p>
                <p className={styles.firstName}>{FIRST_NAME}</p>
                <p className={styles.lastName}>{LAST_NAME}</p>
              </div>
            )}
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
                <Link href={href}>{label}</Link>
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
      </header>

      <motion.div
        className={styles.burgerWrapper}
        animate={{ scale: showBurger || isActive ? 1 : 0 }}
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
