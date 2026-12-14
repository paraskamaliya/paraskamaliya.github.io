// Single source of truth for site-wide values — change these when going live.
export const SITE_URL = "https://paraskamaliya.github.io";
export const SITE_NAME = "Paras Kamaliya";
export const FIRST_NAME = "Paras";
export const LAST_NAME = "Kamaliya";
export const ROLE = "Full-Stack Engineer · AI";
export const SITE_TITLE = `${SITE_NAME} • ${ROLE}`;
export const SITE_DESCRIPTION =
  "Paras Kamaliya is a full-stack engineer in Surat, India, building AI-powered products with React, Node.js and LLMs.";

export const LOCATION = "Surat, India";
export const TIME_ZONE = "Asia/Kolkata"; // drives the "Local time" shown on the site
export const TIME_ZONE_LABEL = "IST";

// Used by the GitHub activity section, the Ctrl+K command palette and the contact areas.
export const GITHUB_USERNAME = "paraskamaliya";
export const EMAIL = "paraskamaliya5@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/paraskamaliya/";
export const RESUME_URL = ""; // TODO: e.g. "/resume.pdf" after adding the file to /public (hidden while empty)

export const SOCIALS = [
  { label: "GitHub", href: `https://github.com/${GITHUB_USERNAME}` },
  { label: "LinkedIn", href: LINKEDIN_URL },
];
