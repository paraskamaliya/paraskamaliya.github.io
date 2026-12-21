import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import projects from "@/data/projects";
import styles from "./style.module.css";
export default function Projects() {
  return (
    <section className={styles.projects} aria-labelledby="selected-work">
      <h2 id="selected-work" className="serif">
        Selected work
      </h2>
      <div className={styles.body}>
        {projects.map((p) => (
          <Link
            className={styles.project}
            key={p.slug}
            href={"/work/" + p.slug + "/"}
          >
            <div>
              <p className={styles.meta}>
                {p.type} · {p.year}
              </p>
              <h3>{p.name}</h3>
            </div>
            <div>
              <p>{p.summary}</p>
              <span className={styles.link}>
                View project <span aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <Magnetic>
        <Link className={styles.moreWork} href="/work/">
          All selected work <span aria-hidden="true">↗</span>
        </Link>
      </Magnetic>
    </section>
  );
}
