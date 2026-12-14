"use client";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";
import { SITE_NAME } from "@/data/site";
import styles from "./about.module.css";

const skills = [
  {
    number: "01",
    title: "Frontend",
    text: "React, TypeScript and Vite. Fast interfaces, including in-browser code editors and live previews built on Monaco and WebContainers.",
  },
  {
    number: "02",
    title: "Backend",
    text: "Node.js, Express and MongoDB. APIs, background jobs, message queues and the file processing real products need.",
  },
  {
    number: "03",
    title: "AI & LLMs",
    text: "Agent pipelines on Claude, OpenAI and Gemini with LangChain and LangGraph: tool calling, MCP integrations and keeping token costs in check.",
  },
];

// TODO: check the years and wording match your resume.
const journey = [
  {
    when: "2025 — now",
    where: "Quest Labs · Greta",
    what: "Building Greta, an AI app builder: the agent backend, live in-browser previews and the deploy pipeline.",
  },
  {
    when: "2024",
    where: "Quest Labs",
    what: "Joined as an engineer and built the React and core SDKs for Quest's engagement platform.",
  },
  {
    when: "2023",
    where: "Getting started",
    what: "Learned the MERN stack and shipped my first full-stack projects.",
  },
];

export default function About() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1>
          From curious learner
          <br />
          to shipping <span className="serif">AI products</span>
        </h1>
        <p className={`${styles.tagline} serif`}>Still curious...</p>
      </section>

      <Reveal>
      <section className={styles.intro}>
        <div className={styles.introText}>
          <p>
            I&apos;m Paras, a full-stack engineer from Surat, India. I got into web development by
            building MERN projects, and I still love the moment an idea turns into something people
            can actually click.
          </p>
          <p className={styles.introSmall}>
            These days I spend most of my time where product meets AI: React interfaces, Node.js
            services, and LLM agents that plan, call tools and ship code.
          </p>
        </div>
        <div className={styles.stickyImageWrapper}>
          <div className={styles.stickyImage}>
            <img src="/images/portrait.jpg" alt={SITE_NAME} />
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className={styles.services}>
        <h2>What I work with</h2>
        <div className={styles.serviceRows}>
          {skills.map((s) => (
            <div key={s.number} className={styles.serviceRow}>
              <p className={styles.serviceNumber}>{s.number}</p>
              <h3>{s.title}</h3>
              <p className={styles.serviceText}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className={styles.journey}>
        <div className={styles.journeyTitle}>
          <h2>
            The journey
            <br />
            <span className="serif">so far</span>
          </h2>
        </div>
        <ol className={styles.timeline}>
          {journey.map((j) => (
            <li key={j.when} className={styles.timelineItem}>
              <p className={styles.when}>{j.when}</p>
              <div>
                <h3>{j.where}</h3>
                <p>{j.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      </Reveal>

      <ContactSection />
    </main>
  );
}
