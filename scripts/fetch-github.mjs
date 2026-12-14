// Runs before `next build` / `next dev` (see package.json) and saves GitHub activity to
// public/github-activity.json. GitHub Pages only serves static files, so the data is
// fetched at build time; the deploy workflow rebuilds daily to keep it fresh.
//
// With GITHUB_TOKEN set (GitHub Actions provides one): contribution calendar + latest
// commits via GraphQL. Without it, or if GraphQL fails: recent repos via the REST API.
// If both fail, no file is written and the section hides itself on the site.
import { readFile, writeFile, rm } from "node:fs/promises";

const OUT = new URL("../public/github-activity.json", import.meta.url);
const siteFile = await readFile(new URL("../src/data/site.js", import.meta.url), "utf8");
const username = siteFile.match(/GITHUB_USERNAME\s*=\s*"([^"]+)"/)?.[1];

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
      repositories(first: 4, privacy: PUBLIC, ownerAffiliations: OWNER,
                   orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes {
          name url description pushedAt
          primaryLanguage { name color }
          defaultBranchRef {
            target { ... on Commit { history(first: 1) { nodes { messageHeadline committedDate url } } } }
          }
        }
      }
    }
  }
`;

async function fromGraphQL(token) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login: username } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors || !json.data?.user) {
    throw new Error(json.errors?.[0]?.message ?? `GraphQL ${res.status}`);
  }
  const { contributionsCollection, repositories } = json.data.user;
  const cal = contributionsCollection.contributionCalendar;
  return {
    calendar: {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
      ),
    },
    repos: repositories.nodes.map((r) => {
      const commit = r.defaultBranchRef?.target?.history?.nodes?.[0];
      return {
        name: r.name,
        url: r.url,
        description: r.description,
        language: r.primaryLanguage?.name ?? null,
        languageColor: r.primaryLanguage?.color ?? null,
        pushedAt: r.pushedAt,
        lastCommit: commit
          ? { message: commit.messageHeadline, url: commit.url, date: commit.committedDate }
          : null,
      };
    }),
  };
}

async function fromREST(token) {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=4&type=owner`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }
  );
  if (!res.ok) throw new Error(`REST ${res.status}`);
  const repos = await res.json();
  return {
    calendar: null,
    repos: repos.map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      languageColor: null,
      pushedAt: r.pushed_at,
      lastCommit: null,
    })),
  };
}

await rm(OUT, { force: true });

if (!username) {
  console.warn("[github] GITHUB_USERNAME not found in src/data/site.js, skipping");
} else {
  const token = process.env.GITHUB_TOKEN;
  let data = null;
  if (token) {
    try {
      data = await fromGraphQL(token);
    } catch (err) {
      console.warn(`[github] GraphQL failed (${err.message}), falling back to REST`);
    }
  }
  if (!data) {
    try {
      data = await fromREST(token);
    } catch (err) {
      console.warn(`[github] REST failed (${err.message}), section will be hidden`);
    }
  }
  if (data) {
    await writeFile(OUT, JSON.stringify({ username, generatedAt: new Date().toISOString(), ...data }));
    console.log(
      `[github] saved ${data.repos.length} repos` + (data.calendar ? ` + ${data.calendar.total} contributions` : "")
    );
  }
}
