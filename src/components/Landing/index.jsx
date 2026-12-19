import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { SITE_NAME, LOCATION } from "@/data/site";
import styles from "./style.module.css";
export default function Landing() {
  return (
    <section className={styles.landing}>
      <p className={styles.location}>Based in {LOCATION}</p>
      <h1>
        {SITE_NAME}
        <span>
          Full-stack engineer
          <br />
          building with <em className="serif">AI.</em>
        </span>
      </h1>
      <p className={styles.summary}>
        I build products with React, Node.js and LLMs, from the interface to the
        agents and APIs behind it.
      </p>
      <div className={styles.actions}>
        <Magnetic>
          <Link href="/work/">
            View selected work <span aria-hidden="true">↗</span>
          </Link>
        </Magnetic>
        <Magnetic>
          <Link href="/contact/">Contact me</Link>
        </Magnetic>
      </div>
    </section>
  );
}
