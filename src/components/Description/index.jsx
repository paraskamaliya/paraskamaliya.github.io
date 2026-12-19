import Rounded from "@/components/Rounded";
import styles from "./style.module.css";
export default function Description() {
  return (
    <section className={styles.description}>
      <div className={styles.body}>
        <p>
          From the interface people click to the agents and APIs working behind
          it.
        </p>
        <div>
          <p>
            Since 2024 I’ve been at Quest Labs. I now work on Greta, an AI app
            builder: live in-browser previews, multi-model agent pipelines and
            one-click deploys.
          </p>
          <Rounded href="/about/" borderless className={styles.button}>
            About me
          </Rounded>
        </div>
      </div>
    </section>
  );
}
