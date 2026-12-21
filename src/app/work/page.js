import Archive from "../Archive";
import { GITHUB_USERNAME } from "@/data/site";
import { Footer, Featured } from "../Swiss";
import s from "../swiss.module.css";

export const metadata = {title: "Selected work | Paras Kamaliya", description: "Explore Greta, Quest SDKs and seven earlier web projects by Paras Kamaliya.",alternates:{canonical:"/work/"}};

export default function Work() {
  return <main className={s.page}>
    <h1 className={s.workTitle}>Selected work</h1>
    <Featured all />
    <Archive />
    <section className={s.section}>
      <h2>Experiments</h2>
      {["Pokedex", "Spin-the-wheel"].map(repo =>
        <a className={s.row} key={repo} href={`https://github.com/${GITHUB_USERNAME}/${repo}`}>
          {repo.replaceAll("-", " ")} ↗
        </a>)}
    </section>
    <Footer />
  </main>;
}
