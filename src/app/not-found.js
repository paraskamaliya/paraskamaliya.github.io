import Rounded from "@/components/Rounded";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.code}>
        4<span className={styles.outline}>0</span>4
      </h1>
      <p className={`${styles.line} serif`}>This page drifted off the map...</p>
      <Rounded href="/" className={styles.button}>
        Back home
      </Rounded>
    </main>
  );
}
