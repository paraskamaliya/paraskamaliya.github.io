"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { SOCIALS } from "@/data/site";
import styles from "./style.module.css";

const navItems = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/work" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

const menuSlide = {
  initial: { x: "calc(100% + 100px)" },
  enter: { x: "0", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
  exit: {
    x: "calc(100% + 100px)",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  },
};

const slide = {
  initial: { x: 80 },
  enter: (i) => ({
    x: 0,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
  exit: (i) => ({
    x: 80,
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i },
  }),
};

function Curve() {
  const [height, setHeight] = useState(0);
  useEffect(() => setHeight(window.innerHeight), []);

  const initialPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q-100 ${height / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q100 ${height / 2} 100 0`;

  const curve = {
    initial: { d: initialPath },
    enter: {
      d: targetPath,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <svg className={styles.svgCurve}>
      {height > 0 && (
        <motion.path
          variants={curve}
          initial="initial"
          animate="enter"
          exit="exit"
        />
      )}
    </svg>
  );
}

export default function Menu({ closeMenu }) {
  const pathname = usePathname();
  const [selected, setSelected] = useState(pathname);

  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.menu}
    >
      <div className={styles.body}>
        <div className={styles.nav}>
          <div className={styles.header}>
            <p>Navigation</p>
          </div>
          {navItems.map((data, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={slide}
              initial="initial"
              animate="enter"
              exit="exit"
              onMouseEnter={() => setSelected(data.href)}
              onMouseLeave={() => setSelected(pathname)}
              className={styles.linkWrapper}
            >
              <motion.div
                className={styles.indicator}
                animate={{ scale: selected === data.href ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              ></motion.div>
              <Magnetic>
                <Link href={data.href} onClick={closeMenu}>
                  {data.title}
                </Link>
              </Magnetic>
            </motion.div>
          ))}
        </div>
        <div className={styles.footer}>
          <p className={styles.footerHeader}>Socials</p>
          <div className={styles.footerLinks}>
            {SOCIALS.map((s) => (
              <Magnetic key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
      <Curve />
    </motion.div>
  );
}
