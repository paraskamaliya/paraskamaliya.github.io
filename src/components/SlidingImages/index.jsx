"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import projects from "@/data/projects";
import styles from "./style.module.css";

const slider1 = projects.slice(0, 4);
const slider2 = projects.slice(4, 8);

export default function SlidingImages() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const height = useTransform(scrollYProgress, [0, 0.9], [50, 0]);

  return (
    <div ref={container} className={styles.slidingImages}>
      <motion.div style={{ x: x1 }} className={styles.slider}>
        {slider1.map((project) => (
          <div
            key={`s1_${project.name}`}
            className={styles.card}
            style={{ backgroundColor: project.color }}
          >
            <div className={styles.imageContainer}>
              <img src={project.src} alt={project.name} />
            </div>
          </div>
        ))}
      </motion.div>
      <motion.div style={{ x: x2 }} className={styles.slider}>
        {slider2.map((project) => (
          <div
            key={`s2_${project.name}`}
            className={styles.card}
            style={{ backgroundColor: project.color }}
          >
            <div className={styles.imageContainer}>
              <img src={project.src} alt={project.name} />
            </div>
          </div>
        ))}
      </motion.div>
      <motion.div style={{ height }} className={styles.circleContainer}>
        <div className={styles.circle}></div>
      </motion.div>
    </div>
  );
}
