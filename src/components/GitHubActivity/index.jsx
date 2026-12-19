import Magnetic from "@/components/Magnetic";
import { GITHUB_USERNAME } from "@/data/site";
import styles from "./style.module.css";
const repos = [
  {
    name: "Portfolio",
    repo: "paraskamaliya.github.io",
    description:
      "Explore this site’s Next.js pages, CSS Modules and static publishing workflow.",
  },
  {
    name: "Pokedex",
    repo: "Pokedex",
    description: "Browse the source of my Pokedex project.",
  },
  {
    name: "Spin the wheel",
    repo: "Spin-the-wheel",
    description:
      "A React and Vite project. Browse the source and implementation.",
  },
];
export default function GitHubActivity() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 className={styles.title}>Selected public repositories</h2>
          <Magnetic>
            <a
              className={styles.profile}
              href={"https://github.com/" + GITHUB_USERNAME}
            >
              GitHub profile ↗
            </a>
          </Magnetic>
        </div>
        <ul className={styles.repos}>
          {repos.map((r) => (
            <li key={r.repo}>
              <a
                className={styles.repo}
                href={"https://github.com/" + GITHUB_USERNAME + "/" + r.repo}
                target="_blank"
                rel="noreferrer"
              >
                <div className={styles.repoTop}>
                  <h3>{r.name}</h3>
                </div>
                <p className={styles.commit}>{r.description}</p>
                <span>Explore source ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
