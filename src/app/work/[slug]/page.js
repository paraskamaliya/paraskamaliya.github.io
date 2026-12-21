import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { notFound } from "next/navigation";
import projects from "@/data/projects";
import styles from "../work.module.css";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export function generateMetadata({ params }) {
  const p = projects.find((p) => p.slug === params.slug);
  return {
    title: p ? p.name + " · Work" : "Project not found",
    description: p?.summary,
    alternates: {canonical: "/work/"+params.slug+"/"},
  };
}
export default function Project({ params }) {
  const p = projects.find((p) => p.slug === params.slug);
  if (!p) notFound();
  return (
    <main className={styles.caseStudy}>
      <Magnetic>
        <Link href="/work/">← All work</Link>
      </Magnetic>
      <header>
        <p>
          {p.type} · {p.year}
        </p>
        <h1>{p.name}</h1>
        <p className={styles.lead}>{p.summary}</p>
        <p>{p.stack.join(" / ")}</p>
      </header>
      <section>
        <h2>Context</h2>
        <p>{p.context}</p>
      </section>
      <section>
        <h2>My contribution</h2>
        <p>{p.contribution}</p>
      </section>
      <section>
        <h2>Work in focus</h2>
        {p.details.map(([title, text]) => (
          <div className={styles.detail} key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
      <p className={styles.note}>{p.note}</p>
      {p.source && (
        <p>
          <Magnetic>
            <a href={p.source} target="_blank" rel="noreferrer">
              Explore the source on GitHub ↗
            </a>
          </Magnetic>
        </p>
      )}
      <footer>
        <h2>Want to discuss the work?</h2>
        <Magnetic>
          <Link href="/contact/">Get in touch ↗</Link>
        </Magnetic>
      </footer>
    </main>
  );
}
