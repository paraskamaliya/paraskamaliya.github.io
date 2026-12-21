"use client";
import { useState } from "react";
import Magnetic from "@/components/Magnetic";
import { EMAIL, LOCATION, SITE_NAME, SOCIALS } from "@/data/site";
import { Heading } from "../Swiss";
import s from "../swiss.module.css";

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
  const [copy, setCopy] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopy("Copied!");
    } catch { setCopy("Select the address above to copy it"); }
  }
  function validate(event) {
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

    if (Object.keys(next).length) {
      event.preventDefault();
      form.elements.namedItem(Object.keys(next)[0]).focus();
    }
  }

  return <main className={s.page}>
    <Heading>Let’s talk</Heading>
    <div className={s.contact}>
      <aside>
        <h2>Email</h2>
        <a className={s.link} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className={s.copy} onClick={copyEmail} aria-live="polite">{copy}</button>
        <h2>Based in</h2>
        <p>{LOCATION}</p>
        {SOCIALS.map(({ label, href }) => <a className={s.link} key={label} href={href}>{label} ↗</a>)}
      </aside>
      <form action={"https://formsubmit.co/" + EMAIL} onSubmit={validate} method="post" noValidate>
        {fields.map(({ name, label, number, type, required, autoComplete }) => {
          const props = {
            name, required, autoComplete,
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? name + "-error" : undefined,
          };
          return <div key={name}>
            <label><span>{number}</span>{label}
              {type === "textarea" ? <textarea {...props} rows={4} /> : <input {...props} type={type} />}
            </label>
            {errors[name] && <small role="alert" id={name + "-error"}>{errors[name]}</small>}
          </div>;
        })}
        <small>FormSubmit processes these details for email delivery. You can also email me directly.</small>
        <Magnetic><button type="submit">Send message ↗</button></Magnetic>

      </form>
    </div>
    <footer className={s.bottom}>© {SITE_NAME}
      <button onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0)}>Back to top ↑</button>
    </footer>
  </main>;
}
