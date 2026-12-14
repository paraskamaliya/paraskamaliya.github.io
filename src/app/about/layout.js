import { SITE_NAME } from "@/data/site";

export const metadata = {
  title: `About • ${SITE_NAME}`,
  description: "Full-stack engineer in Surat, India: the story so far, the tools I use and where I've worked.",
};

export default function AboutLayout({ children }) {
  return children;
}
