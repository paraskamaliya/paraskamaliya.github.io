import Landing from "@/components/Landing";
import { HomeSections } from "./Swiss";

export const metadata = {alternates:{canonical:"/"}};

export default function Home() {
  return <main>
    <Landing />
    <HomeSections />
  </main>;
}
