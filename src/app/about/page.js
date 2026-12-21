import { EMAIL, LOCATION, RESUME_URL, SITE_NAME } from "@/data/site";
import { Experience, Footer, Heading } from "../Swiss";
import s from "../swiss.module.css";

export const metadata = {title: "About | Paras Kamaliya", description: "Full-stack AI engineering experience at Quest Labs, selected tools and a downloadable CV.",alternates:{canonical:"/about/"}};

export default function About() {
  return <main className={s.page}>
    <Heading>About me</Heading>
    <section className={s.bio}>
      <div role="img" aria-label={SITE_NAME} className={s.photo} />
      <div>
        <span className={s.accent}>{LOCATION}</span>
        <h2>Hi, I’m Paras.</h2>
        <p>I’m a full-stack engineer building AI tools at Quest Labs.</p>
        <p>I work on everything from the interface to the deployment pipeline.</p>
        <a className={s.link} download href={RESUME_URL || `mailto:${EMAIL}?subject=CV%20request`}>
          {RESUME_URL ? "Download CV ↓" : "Request CV ↗"}
        </a>
      </div>
    </section>
    <Experience />
    <section className={s.split}>
      <h2>What I build</h2>
      <div>{["AI agents", "Browser-based editors", "Developer tools"].map(item =>
        <p className={s.row} key={item}>{item}</p>)}</div>
    </section>
    <Footer />
  </main>;
}
