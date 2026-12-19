import projects from "@/data/projects";
import { SITE_URL } from "@/data/site";

export default function sitemap() {
  return [
    "",
    "/work",
    "/about",
    "/contact",
    ...projects.map((p) => "/work/" + p.slug),
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
