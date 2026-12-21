"use client";
import { EMAIL, LOCATION, SITE_NAME, SOCIALS } from "@/data/site";
import { Heading } from "../Swiss";
import s from "../swiss.module.css";

function compose(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const body = fields.get("message") + "\n\n" + fields.get("name") + "\n" + fields.get("email");
  window.location.href = `mailto:${EMAIL}?subject=Portfolio%20enquiry&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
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
      <form onSubmit={compose} method="post">
        <label><span>01</span>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label><span>02</span>Your email<input name="email" type="email" autoComplete="email" required /></label>
        <label><span>03</span>Message<textarea name="message" rows={5} required /></label>
        <small>Opens a draft in your email app. Send it from there.</small>
        <button type="submit">Open email draft ↗</button>
      </form>
    </div>
    <footer className={s.bottom}>© {SITE_NAME}
      <button onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0)}>Back to top ↑</button>
    </footer>
  </main>;
}
