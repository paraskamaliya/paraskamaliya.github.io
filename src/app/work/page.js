import Link from "next/link";
import studies from "@/data/projects";
import projects from "@/data/archive";
import { GITHUB_USERNAME } from "@/data/site";
import { Footer, Showcase } from "../Swiss";
import s from "../swiss.module.css";

export default function Work() {
  return <main className={s.page}>
    <h1 className={s.workTitle}>Selected work</h1>
    <span className={s.accent}>({String(projects.length).padStart(2, "0")})</span>
    <Showcase />
    <section className={s.section}>
      <h2>Case studies</h2>
      {studies.map(p =>
        <Link key={p.slug} className={s.row} href={`/work/${p.slug}/`}>
          {p.name} ↗
        </Link>)}
    </section>
    <section className={s.section}>
      <h2>Experiments</h2>
      {["Pokedex", "Spin-the-wheel"].map(repo =>
        <a className={s.row} key={repo} href={`https://github.com/${GITHUB_USERNAME}/${repo}`}>
          {repo.replaceAll("-", " ")} ↗
        </a>)}
    </section>
    <Footer />
  </main>;
}
