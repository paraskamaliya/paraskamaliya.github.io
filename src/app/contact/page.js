"use client";
import Magnetic from "@/components/Magnetic";
import { useState } from "react";
import LocalTime from "@/components/LocalTime";
import Reveal from "@/components/Reveal";
import {
  EMAIL,
  LOCATION,
  SITE_NAME,
  SOCIALS,
  TIME_ZONE_LABEL,
} from "@/data/site";
import styles from "./contact.module.css";

const fields = [
  {
    number: "01",
    name: "name",
    label: "Your name (required)",
    placeholder: "Your name",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    number: "02",
    name: "email",
    label: "Email (required)",
    placeholder: "you@example.com",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    number: "03",
    name: "message",
    label: "Message (required)",
    placeholder: "Tell me about the role or project.",
    type: "textarea",
    required: true,
  },
  {
    number: "04",
    name: "company",
    label: "Company (optional)",
    placeholder: "Company name",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
];

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  function prepareEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const next = {};
    for (const field of fields) {
      const input = form.elements.namedItem(field.name);
      if (field.required && !input.value.trim())
        next[field.name] = "Please complete this field.";
      else if (!input.validity.valid)
        next[field.name] = "Enter a valid email address.";
    }
    setErrors(next);
    setStatus("");
    if (Object.keys(next).length) {
      form.elements.namedItem(Object.keys(next)[0]).focus();
      return;
    }
    const data = new FormData(form);
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Company: " + (data.get("company") || "Not provided"),
      "",
      data.get("message"),
    ].join("\n");
    window.location.href =
      "mailto:" +
      EMAIL +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + data.get("name")) +
      "&body=" +
      encodeURIComponent(body);
    setStatus(
      "Your email app has been requested. Review and send the draft there. Nothing has been sent by this website. If no app opened, use the email link above.",
    );
  }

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
            <p className={styles.emailAlternative}>
              Prefer email?{" "}
              <Magnetic>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </Magnetic>
            </p>
          </div>
          <svg
            className={styles.arrow}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M7 7l10 10M17 7v10H7" />
          </svg>
        </section>

        <Reveal>
          <div className={styles.content}>
            <form className={styles.form} onSubmit={prepareEmail} noValidate>
              {fields.map((f) => (
                <div key={f.number} className={styles.field}>
                  <p className={styles.fieldNumber}>{f.number}</p>
                  <label>
                    <span>{f.label}</span>
                    {f.type === "textarea" ? (
                      <textarea
                        name={f.name}
                        required={f.required}
                        rows={4}
                        maxLength={3000}
                        placeholder={f.placeholder}
                        aria-invalid={!!errors[f.name]}
                        aria-describedby={
                          errors[f.name] ? f.name + "-error" : undefined
                        }
                      />
                    ) : (
                      <input
                        name={f.name}
                        type={f.type}
                        required={f.required}
                        autoComplete={f.autoComplete}
                        maxLength={200}
                        placeholder={f.placeholder}
                        aria-invalid={!!errors[f.name]}
                        aria-describedby={
                          errors[f.name] ? f.name + "-error" : undefined
                        }
                      />
                    )}
                    {errors[f.name] && (
                      <small id={f.name + "-error"} className={styles.error}>
                        {errors[f.name]}
                      </small>
                    )}
                  </label>
                </div>
              ))}
              <div className={styles.submitWrapper}>
                <Magnetic>
                  <button type="submit" className={styles.submit}>
                    Prepare email draft ↗
                  </button>
                </Magnetic>
              </div>
              <p className={styles.formHint}>
                Opens your email app. You review and send the message there.
              </p>
              <p role="status" className={styles.status}>
                {status}
              </p>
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
