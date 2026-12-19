"use client";
import { useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import Rounded from "@/components/Rounded";
import Magnetic from "@/components/Magnetic";
import LocalTime from "@/components/LocalTime";
import { EMAIL, LINKEDIN_URL, SITE_NAME, SOCIALS } from "@/data/site";
import styles from "./style.module.css";

export default function ContactSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [120, 90]);

  return (
    <motion.footer style={{ y }} ref={container} className={styles.contact}>
      <div className={styles.body}>
        <div className={styles.title}>
          <span>
            <div className={styles.imageContainer}>
              <img src="/images/avatar.jpg" alt={SITE_NAME} />
            </div>
            <h2>Let&apos;s work</h2>
          </span>
          <h2 className="serif">together</h2>
          <motion.div style={{ rotate }} className={styles.arrow}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 7l10 10M17 7v10H7" />
            </svg>
          </motion.div>
          <div className={styles.buttonContainer}>
            <Rounded
              href="/contact/"
              backgroundColor="#a84a26"
              className={styles.button}
            >
              Get in touch
            </Rounded>
          </div>
        </div>
        <div className={styles.nav}>
          <Rounded href={`mailto:${EMAIL}`} className={styles.pill}>
            {EMAIL}
          </Rounded>
          <Rounded
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.pill}
          >
            LinkedIn
          </Rounded>
        </div>
        <div className={styles.info}>
          <div>
            <span>
              <h3>Version</h3>
              <p>2026 © Edition</p>
            </span>
            <span>
              <h3>Local time</h3>
              <LocalTime />
            </span>
          </div>
          <div>
            <span>
              <h3>Socials</h3>
              {SOCIALS.map((s) => (
                <Magnetic key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </Magnetic>
              ))}
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
