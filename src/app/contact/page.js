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

  return <main className={s.page}>
    <Heading>Let’s talk</Heading>
    <div className={s.contact}>
      <aside>
        <h2>Email</h2>
        <a className={s.link} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <h2>Based in</h2>
        <p>{LOCATION}</p>
        {SOCIALS.map(({ label, href }) => <a className={s.link} key={label} href={href}>{label} ↗</a>)}
      </aside>
      <form onSubmit={prepareEmail} method="post" noValidate>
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
        <small>Opens a draft in your email app. Send it from there.</small>
        <Magnetic><button type="submit">Open email draft ↗</button></Magnetic>
        <small role="status">{status}</small>
      </form>
    </div>
    <footer className={s.bottom}>© {SITE_NAME}
      <button onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0)}>Back to top ↑</button>
    </footer>
  </main>;
}
