"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Rounded from "@/components/Rounded";
import styles from "./style.module.css";

const phrase =
  "I build full-stack products with React, Node.js and LLMs — from the interface people click to the agents and APIs working behind it.";

const slideUp = {
  initial: { y: "100%" },
  open: (i) => ({ y: "0%", transition: { duration: 0.5, delay: 0.01 * i } }),
  closed: { y: "100%", transition: { duration: 0.5 } },
};

const opacity = {
  initial: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0.5, delay: 0.4 } },
  closed: { opacity: 0, transition: { duration: 0.5 } },
};

export default function Description() {
  const description = useRef(null);
  const isInView = useInView(description, { once: false, margin: "-10% 0px" });

  return (
    <section ref={description} className={styles.description}>
      <div className={styles.body}>
        <p>
          {phrase.split(" ").map((word, index) => (
            <span key={index} className={styles.mask}>
              <motion.span
                variants={slideUp}
                custom={index}
                animate={isInView ? "open" : "closed"}
                initial="initial"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </p>
        <motion.p variants={opacity} animate={isInView ? "open" : "closed"} initial="initial">
          Since 2024 I&apos;ve been at Quest Labs, where I work on Greta, an AI app builder: live
          in-browser previews, multi-model agent pipelines and one-click deploys.
        </motion.p>
        <div data-scroll data-scroll-speed={0.1}>
          <Rounded className={styles.button}>
            <p>About me</p>
          </Rounded>
        </div>
      </div>
    </section>
  );
}
