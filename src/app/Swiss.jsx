import Link from "next/link";
import { SOCIALS } from "@/data/site";
import s from "./swiss.module.css";

const projects = [
  {
    title: "Greta", kind: "AI application builder", art: s.greta,
    detail: "I work on the agent that turns prompts into code, the live preview inside the browser and the pipeline that deploys the app.",
  },
  {
    title: "Quest Labs SDKs", kind: "Developer tools", art: s.quest,
    detail: "I built the React and core SDKs that developers use to integrate Quest’s engagement tools into their apps.",
  },
];

export function Heading({ children }) {
  return <h1 className={s.title}>{children}
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="12">
      <path d="M5 5L93 93M12 93H93V12" />
    </svg>
  </h1>;
}

export function Footer() {
  return <footer className={s.footer}>
    <Link href="/contact" className={s.talk}>Let’s talk ↗</Link>
    {SOCIALS.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
  </footer>;
}

export function Experience() {
  return <section className={s.section}>
    <h2>Experience</h2>
    <div className={s.row}><strong>Quest Labs</strong><span>Full-stack engineering</span></div>
  </section>;
}

function Art({ project }) {
  return <div className={s.frame}><div className={project.art} /></div>;
}

export function Showcase() {
  return projects.map((p, i) => <article className={s.project} key={p.title}>
    <Art project={p} />
    <div>
      <h2>0{i + 1} / {p.title}</h2>
      <p>{p.kind}</p>
      <details>
        <summary><span>View project</span><span>Close</span></summary>
        <p>{p.detail}</p>
      </details>
    </div>
  </article>);
}

export function HomeSections() {
  return <div className={s.paper}>
    <section className={s.split}>
      <span className={s.accent}>01 / Intro</span>
      <div><h2>I build AI tools that take ideas from prompt to production.</h2>
        <Link href="/about" className={s.link}>About me ↗</Link>
      </div>
    </section>
    <section className={s.section}>
      <h2>Selected work</h2>
      <div className={s.gallery}>
        {projects.map(p => <Link href="/work" key={p.title}>
          <Art project={p} />{p.title} ↗
        </Link>)}
      </div>
    </section>
    <Experience />
    <div className={s.line}><h2>Expertise</h2>React / Node.js / AI agents</div>
    <div className={s.line}><h2>Experiments</h2><a className={s.link} href={SOCIALS[0].href}>Explore GitHub ↗</a></div>
    <Footer />
  </div>;
}
