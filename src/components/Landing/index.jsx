import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { LOCATION, SITE_NAME } from "@/data/site";
import styles from "./style.module.css";

export default function Landing() {
  return (
    <section className={styles.landing}>
      <h1 className={styles.name}>{SITE_NAME}</h1>
      <div className={styles.studio} aria-hidden="true">
        <div className={styles.portrait} />
      </div>
      <div className={styles.caption}>
        <p>
          Full-stack engineer
          <br />
          building with AI.
        </p>
        <span>{LOCATION}</span>
      </div>
      <Magnetic>
        <Link className={styles.work} href="/work/">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
          >
            <path d="M3 3L43 43M10 43H43V10" />
          </svg>
          <span>Explore work</span>
        </Link>
      </Magnetic>
    </section>
  );
}
