import Link from "next/link";
import Rounded from "@/components/Rounded";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.code}>
        4<span className={styles.outline}>0</span>4
      </h1>
      <p className={`${styles.line} serif`}>This page drifted off the map...</p>
      <Link href="/">
        <Rounded className={styles.button}>
          <p>Back home</p>
        </Rounded>
      </Link>
    </main>
  );
}
