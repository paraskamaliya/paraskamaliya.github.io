import Link from "next/link";
import { SOCIALS } from "@/data/site";
import s from "./swiss.module.css";

import studies from "@/data/projects";
import ui from "./studio.module.css";
import {Pipeline, Console, Calendar} from "./Studio";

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
    <ol className={ui.timeline}>
      {studies.slice(0,2).map(p=><li key={p.slug}>
        <span className={s.accent}>{p.year}</span>
        <div><Link href={"/work/"+p.slug+"/"}>Quest Labs · {p.name} ↗</Link><p>{p.summary}</p></div>
      </li>)}
    </ol>
  </section>;
}

export function Featured({all=false}) {
  return <div className={ui.cards}>
    {studies.slice(0,all?3:2).map((p,i)=>
      <Link key={p.slug} href={"/work/"+p.slug+"/"}>
        <small>0{i+1} / {p.stack.join(" · ")}</small>
        <strong>{p.name} ↗</strong><p>{p.summary}</p>
      </Link>)}
  </div>;
}

export function HomeSections() {
  return <div className={s.paper}>
    <section className={s.split}>
      <span className={s.accent}>01 / Intro</span>
      <div><h2>I build AI agents, browser-based editors and the pipelines that deploy what you create.</h2>
        <Link href="/about" className={s.link}>About me ↗</Link>
      </div>
    </section>
    <section className={s.section}>
      <h2>Selected work</h2>
      <Featured />
      <Link href="/work" className={s.link}>All projects ↗</Link>
    </section>
    <Pipeline />
    <Experience />
    <div className={s.line}><h2>Expertise</h2>React / Node.js / AI agents</div>
    <Console />
    <Calendar />
    <Footer />
  </div>;
}
