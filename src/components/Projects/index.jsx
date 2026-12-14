"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import Rounded from "@/components/Rounded";
import projects from "@/data/projects";
import styles from "./style.module.css";

const scaleAnimation = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  enter: { scale: 1, x: "-50%", y: "-50%", transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
  closed: { scale: 0, x: "-50%", y: "-50%", transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] } },
};

const featured = projects.slice(0, 4);

export default function Projects() {
  const router = useRouter();
  const [modal, setModal] = useState({ active: false, index: 0 });
  const { active, index } = modal;

  const modalContainer = useRef(null);
  const cursor = useRef(null);
  const cursorLabel = useRef(null);
  const moveRefs = useRef(null);

  useEffect(() => {
    moveRefs.current = {
      x: gsap.quickTo(modalContainer.current, "left", { duration: 0.8, ease: "power3" }),
      y: gsap.quickTo(modalContainer.current, "top", { duration: 0.8, ease: "power3" }),
      cx: gsap.quickTo(cursor.current, "left", { duration: 0.5, ease: "power3" }),
      cy: gsap.quickTo(cursor.current, "top", { duration: 0.5, ease: "power3" }),
      lx: gsap.quickTo(cursorLabel.current, "left", { duration: 0.45, ease: "power3" }),
      ly: gsap.quickTo(cursorLabel.current, "top", { duration: 0.45, ease: "power3" }),
    };
  }, []);

  const moveItems = (x, y) => {
    const m = moveRefs.current;
    if (!m) return;
    m.x(x);
    m.y(y);
    m.cx(x);
    m.cy(y);
    m.lx(x);
    m.ly(y);
  };

  const manageModal = (isActive, idx, x, y) => {
    moveItems(x, y);
    setModal({ active: isActive, index: idx });
  };

  return (
    <section
      className={styles.projects}
      onMouseMove={(e) => moveItems(e.clientX, e.clientY)}
    >
      <h2 className={`${styles.sectionTitle} serif`}>Recent work</h2>
      <div className={styles.body}>
        {featured.map((project, idx) => (
          <div
            key={project.name}
            className={styles.project}
            onClick={() => router.push("/work")}
            onMouseEnter={(e) => manageModal(true, idx, e.clientX, e.clientY)}
            onMouseLeave={(e) => manageModal(false, idx, e.clientX, e.clientY)}
          >
            <h3>{project.name}</h3>
            <p>{project.services}</p>
          </div>
        ))}
      </div>

      <Rounded className={styles.moreWork} onClick={() => router.push("/work")}>
        <p>
          More work<sup>{projects.length}</sup>
        </p>
      </Rounded>

      <motion.div
        ref={modalContainer}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
        className={styles.modalContainer}
      >
        <div style={{ top: index * -100 + "%" }} className={styles.modalSlider}>
          {featured.map((project) => (
            <div
              key={`modal_${project.name}`}
              className={styles.modal}
              style={{ backgroundColor: project.color }}
            >
              <img src={project.src} alt={project.name} width={300} />
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        ref={cursor}
        className={styles.cursor}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      ></motion.div>
      <motion.div
        ref={cursorLabel}
        className={styles.cursorLabel}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      >
        View
      </motion.div>
    </section>
  );
}
