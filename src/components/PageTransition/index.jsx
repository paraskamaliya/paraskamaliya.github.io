"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import styles from "./style.module.css";

const routes = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
};

const anim = (variants) => ({
  variants,
  initial: "initial",
  animate: "enter",
  exit: "exit",
});

// Curved overlay that covers the page on mount, then sweeps up to reveal it.
function Curve({ label }) {
  const [dimensions, setDimensions] = useState({ width: null, height: null });

  useEffect(() => {
    const resize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const { width, height } = dimensions;

  const text = {
    initial: { opacity: 1 },
    enter: {
      opacity: 0,
      top: -100,
      transition: { duration: 0.75, delay: 0.3, ease: [0.76, 0, 0.24, 1] },
      transitionEnd: { top: "47.5%" },
    },
  };

  if (width == null) {
    return <div className={`${styles.curve} ${styles.background}`} />;
  }

  const initialPath = `M0 300 Q${width / 2} 0 ${width} 300 L${width} ${height + 300} Q${width / 2} ${height + 600} 0 ${height + 300} L0 300`;
  const targetPath = `M0 300 Q${width / 2} 0 ${width} 300 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 300`;

  const translate = {
    initial: { top: "-300px" },
    enter: {
      top: "-100vh",
      transition: { duration: 0.75, delay: 0.3, ease: [0.76, 0, 0.24, 1] },
      transitionEnd: { top: "100vh" },
    },
  };

  const curvePath = {
    initial: { d: initialPath },
    enter: { d: targetPath, transition: { duration: 0.75, delay: 0.3, ease: [0.76, 0, 0.24, 1] } },
  };

  return (
    <div className={styles.curve}>
      <motion.p className={styles.route} {...anim(text)}>
        {label}
      </motion.p>
      <motion.svg {...anim(translate)}>
        <motion.path {...anim(curvePath)}></motion.path>
      </motion.svg>
    </div>
  );
}

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => setIsFirstLoad(false), []);

  // On first load of "/", the Preloader owns the intro — skip the curve there.
  const showCurve = !(isFirstLoad && pathname === "/");

  return (
    <MotionConfig reducedMotion="user">
      <div key={pathname} className={styles.page}>
        {showCurve && <Curve label={routes[pathname.replace(/\/$/, "") || "/"] ?? ""} />}
        {children}
      </div>
    </MotionConfig>
  );
}
