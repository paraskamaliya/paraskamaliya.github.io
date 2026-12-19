import Projects from "@/components/Projects";
import ContactSection from "@/components/ContactSection";
import styles from "./work.module.css";
export default function Work() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1>
          Building products,
          <br />
          from interface to <span className="serif">infrastructure.</span>
        </h1>
        <p className={styles.intro}>
          Selected employment work and personal projects. Each overview explains
          my role and the scope of the work.
        </p>
      </section>
      <Projects />
      <ContactSection />
    </main>
  );
}
