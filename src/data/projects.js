// Employment details are taken from the existing About page. Do not invent outcomes or screenshots.
const projects = [
  {
    slug: "greta",
    name: "Greta",
    type: "Employment · Quest Labs",
    year: "2025–present",
    services: "AI app builder",
    stack: ["React", "Node.js", "LLMs"],
    summary:
      "Agent backend, live in-browser previews and the deployment pipeline.",
    context:
      "Greta is an AI app builder. The work brings together a product interface, agents that plan and call tools, and a path from generated code to a live application.",
    contribution:
      "My work spans the agent backend, live in-browser previews and the deployment pipeline.",
    details: [
      [
        "Agent backend",
        "Multi-model agent pipelines and tool calling with Claude, OpenAI and Gemini.",
      ],
      [
        "Live previews",
        "In-browser code editors and previews using Monaco and WebContainers.",
      ],
      [
        "Deployment",
        "Connecting the app-building workflow to one-click deploys.",
      ],
    ],
    note: "This overview describes my contribution at Quest Labs. Product screenshots and measured outcomes are not published here.",
  },
  {
    slug: "quest-sdk",
    name: "Quest SDKs",
    type: "Employment · Quest Labs",
    year: "2024",
    services: "React and core SDKs",
    stack: ["React", "SDKs"],
    summary: "React and core SDK work for Quest’s engagement platform.",
    context:
      "Quest’s engagement platform provides the product context for this work. I joined Quest Labs as an engineer in 2024.",
    contribution: "I built React and core SDKs for the engagement platform.",
    details: [
      ["React SDK", "Work on the React SDK for the engagement platform."],
      ["Core SDKs", "Work on the core SDKs underlying those integrations."],
    ],
    note: "This overview is limited to the role described in my experience. Implementation details and measured outcomes are not published here.",
  },
  {
    slug: "portfolio",
    name: "Personal portfolio",
    type: "Personal project",
    year: "2026",
    services: "Interface and development",
    stack: ["Next.js", "React", "CSS Modules"],
    summary:
      "A static portfolio built with Next.js and published on GitHub Pages.",
    context:
      "A place to explain my engineering experience, present selected work and make it easy to get in touch.",
    contribution:
      "The site brings together a responsive interface, project overviews and a keyboard command palette.",
    details: [
      ["Static delivery", "Next.js exports static pages for GitHub Pages."],
      [
        "Interaction",
        "React, Framer Motion, GSAP and Lenis power the interface.",
      ],
      [
        "Navigation",
        "A command palette provides shortcuts to pages and contact links.",
      ],
    ],
    source: "https://github.com/paraskamaliya/paraskamaliya.github.io",
    note: "The source repository is public. No private employment code is included.",
  },
];
export default projects;
