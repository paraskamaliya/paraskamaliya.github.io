"use client";
import Magnetic from "@/components/Magnetic";
import Rounded from "@/components/Rounded";
import LocalTime from "@/components/LocalTime";
import Reveal from "@/components/Reveal";
import { EMAIL, LOCATION, SITE_NAME, SOCIALS, TIME_ZONE_LABEL } from "@/data/site";
import styles from "./contact.module.css";

const fields = [
  { number: "01", label: "What's your name?", placeholder: "John Doe *", type: "input" },
  { number: "02", label: "What's your email?", placeholder: "john@doe.com *", type: "input" },
  { number: "03", label: "Which company are you with?", placeholder: "Acme Inc.", type: "input" },
  { number: "04", label: "What's it about?", placeholder: "A full-stack role, a project, a quick question ...", type: "input" },
  { number: "05", label: "Your message", placeholder: "Hi Paras, ... *", type: "textarea" },
];

export default function Contact() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroTitle}>
            <div className={styles.avatar}>
              <img src="/images/avatar.jpg" alt={SITE_NAME} />
            </div>
            <h1>
              Have a role or an idea?
              <br />
              Let&apos;s <span className="serif">talk</span>
            </h1>
          </div>
          <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 7l10 10M17 7v10H7" />
          </svg>
        </section>

        <Reveal>
        <div className={styles.content}>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <div key={f.number} className={styles.field}>
                <p className={styles.fieldNumber}>{f.number}</p>
                <label>
                  <span>{f.label}</span>
                  {f.type === "textarea" ? (
                    <textarea rows={4} placeholder={f.placeholder}></textarea>
                  ) : (
                    <input type="text" placeholder={f.placeholder} />
                  )}
                </label>
              </div>
            ))}
            <div className={styles.submitWrapper}>
              <Rounded backgroundColor="#a84a26" className={styles.submit}>
                <p>Send it!</p>
              </Rounded>
            </div>
          </form>

          <aside className={styles.details}>
            <div className={styles.detailBlock}>
              <h3>Contact details</h3>
              <Magnetic>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </Magnetic>
            </div>
            <div className={styles.detailBlock}>
              <h3>Details</h3>
              <p>Location: {LOCATION}</p>
              <p>Time zone: {TIME_ZONE_LABEL} (GMT+5:30)</p>
            </div>
            <div className={styles.detailBlock}>
              <h3>Socials</h3>
              {SOCIALS.map((s) => (
                <Magnetic key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </Magnetic>
              ))}
            </div>
          </aside>
        </div>
        </Reveal>

        <footer className={styles.footer}>
          <span>
            <h3>Version</h3>
            <p>2026 © Edition</p>
          </span>
          <span>
            <h3>Local time</h3>
            <LocalTime />
          </span>
        </footer>
      </div>
    </main>
  );
}
