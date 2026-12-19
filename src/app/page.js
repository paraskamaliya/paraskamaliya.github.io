import Landing from "@/components/Landing";
import Description from "@/components/Description";
import Projects from "@/components/Projects";
import GitHubActivity from "@/components/GitHubActivity";
import ContactSection from "@/components/ContactSection";
export default function Home() {
  return (
    <main>
      <Landing />
      <Projects />
      <Description />
      <GitHubActivity />
      <ContactSection />
    </main>
  );
}
