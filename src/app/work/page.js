"use client";
import { useState } from "react";
import ContactSection from "@/components/ContactSection";
import Rounded from "@/components/Rounded";
import Reveal from "@/components/Reveal";
import projects from "@/data/projects";
import styles from "./work.module.css";

const filters = [
  { key: "all", label: "All" },
  { key: "design", label: "Design" },
  { key: "development", label: "Development" },
];

const countFor = (key) =>
  key === "all"
    ? projects.length
    : projects.filter((p) => p.category === key || p.category === "both").length;

export default function Work() {
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("list");

  const visible =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter || p.category === "both");

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1>
          Building <span className="serif">bold</span>
          <br />
          digital experiences
        </h1>
      </section>

      <Reveal>
      <div className={styles.controls}>
        <div className={styles.filters}>
          {filters.map((f) => (
            <button
              key={f.key}
              className={`${styles.filter} ${filter === f.key ? styles.filterActive : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              {f.key !== "all" && <sup>{countFor(f.key)}</sup>}
            </button>
          ))}
        </div>
        <div className={styles.viewToggle}>
          <button
            aria-label="List view"
            className={`${styles.toggleBtn} ${view === "list" ? styles.toggleActive : ""}`}
            onClick={() => setView("list")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button
            aria-label="Grid view"
            className={`${styles.toggleBtn} ${view === "grid" ? styles.toggleActive : ""}`}
            onClick={() => setView("grid")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="4" y="4" width="7" height="7" />
              <rect x="13" y="4" width="7" height="7" />
              <rect x="4" y="13" width="7" height="7" />
              <rect x="13" y="13" width="7" height="7" />
            </svg>
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className={styles.table}>
          <div className={`${styles.row} ${styles.headRow}`}>
            <p>Client</p>
            <p>Location</p>
            <p>Services</p>
            <p>Year</p>
          </div>
          <div className={styles.rows}>
            {visible.map((p) => (
              <div key={p.name} className={styles.row}>
                <h2>{p.name}</h2>
                <p>{p.location}</p>
                <p>{p.services}</p>
                <p>{p.year}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.grid}>
          {visible.map((p) => (
            <div key={p.name} className={styles.card}>
              <div className={styles.cardImage} style={{ backgroundColor: p.color }}>
                <img src={p.src} alt={p.name} />
              </div>
              <h2>{p.name}</h2>
              <p>
                {p.services} • {p.year}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className={styles.archive}>
        <Rounded>
          <p>
            Archive<sup>66</sup>
          </p>
        </Rounded>
      </div>
      </Reveal>

      <ContactSection />
    </main>
  );
}
