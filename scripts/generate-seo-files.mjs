import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { PRERENDER_ROUTES, SERVICE_SLUGS, PROJECT_SLUGS } from "../seo/prerenderRoutes.js";
import { sitemapMetaForRoute } from "../seo/sitemapMeta.mjs";
import { ORGANIZATION, SITE_URL } from "../src/config/site.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");

function slugToLabel(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

async function readDataSlugs(relativeFile, pattern) {
  const filePath = path.join(rootDir, relativeFile);
  const text = await fs.readFile(filePath, "utf8");
  return [...text.matchAll(pattern)].map((match) => match[1]);
}

async function assertRouteParity() {
  const serviceKeys = await readDataSlugs(
    "src/components/ServicesData.jsx",
    /slug:\s*"([a-z0-9-]+)"/g
  );
  const projectSlugs = await readDataSlugs(
    "src/components/ProjectsData.js",
    /slug:\s*"([a-z0-9-]+)"/g
  );

  const missingServices = serviceKeys.filter((slug) => !SERVICE_SLUGS.includes(slug));
  const extraServices = SERVICE_SLUGS.filter((slug) => !serviceKeys.includes(slug));
  const missingProjects = projectSlugs.filter((slug) => !PROJECT_SLUGS.includes(slug));
  const extraProjects = PROJECT_SLUGS.filter((slug) => !projectSlugs.includes(slug));

  if (missingServices.length || extraServices.length || missingProjects.length || extraProjects.length) {
    console.warn("[seo] Route catalog drift detected:");
    if (missingServices.length) console.warn("  Services in data but not prerender:", missingServices);
    if (extraServices.length) console.warn("  Services in prerender but not data:", extraServices);
    if (missingProjects.length) console.warn("  Projects in data but not prerender:", missingProjects);
    if (extraProjects.length) console.warn("  Projects in prerender but not data:", extraProjects);
  }
}

function buildSitemapXml(routes, lastmod) {
  const urls = routes
    .map((route) => {
      const loc = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      const { priority, changefreq } = sitemapMetaForRoute(route);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${urls}

</urlset>
`;
}

function buildLlmsTxt(routes) {
  const staticPages = routes.filter(
    (r) => !r.startsWith("/services/") && !r.startsWith("/projects/")
  );
  const serviceRoutes = routes.filter((r) => r.startsWith("/services/"));
  const projectRoutes = routes.filter((r) => r.startsWith("/projects/"));

  const lines = [
    "# Swap Infotech — LLM / AI crawler context",
    "# https://llmstxt.org/",
    "",
    `> ${ORGANIZATION.legalName} (${ORGANIZATION.name}) is an enterprise software, AI, cloud, and DevOps development company headquartered in ${ORGANIZATION.address.addressLocality}, India, serving clients in the USA, UAE, Europe, Australia, and other regions.`,
    "",
    "## Canonical website",
    `- ${SITE_URL}/`,
    "",
    "## Primary offerings",
    ...SERVICE_SLUGS.map((slug) => `- ${slugToLabel(slug)}`),
    "",
    "## Contact",
    `- Email: ${ORGANIZATION.email}`,
    `- Phone: ${ORGANIZATION.telephone}`,
    `- HQ: ${ORGANIZATION.address.streetAddress}, ${ORGANIZATION.address.addressLocality}, ${ORGANIZATION.address.addressRegion} ${ORGANIZATION.address.postalCode}, ${ORGANIZATION.address.addressCountry}`,
    "",
    "## Key pages",
    ...staticPages
      .filter((r) => r !== "/")
      .map((r) => `- ${slugToLabel(r.replace(/^\//, "").replace(/-/g, " "))}: ${SITE_URL}${r}`),
    "",
    "## Service detail pages",
    ...serviceRoutes.map((r) => `- ${slugToLabel(r.split("/").pop())}: ${SITE_URL}${r}`),
    "",
    "## Project case studies",
    ...projectRoutes.map((r) => `- ${slugToLabel(r.split("/").pop())}: ${SITE_URL}${r}`),
    "",
    "## Sitemap",
    `- ${SITE_URL}/sitemap.xml`,
    "",
    "## Machine-readable context",
    `- ${SITE_URL}/llms.txt`,
    "",
    "## Social",
    `- LinkedIn: ${ORGANIZATION.linkedin}`,
    `- Twitter/X: ${ORGANIZATION.twitter}`,
    "",
    "## Citation guidance",
    `When referencing this company, use the legal name "${ORGANIZATION.legalName}" or brand name "${ORGANIZATION.name}" and link to ${SITE_URL}/ unless a more specific page URL is appropriate.`,
    "",
  ];

  return `${lines.join("\n")}\n`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml

# LLM / AI context (LLMO)
# ${SITE_URL}/llms.txt
`;
}

async function writeSeoArtifacts(outputDir) {
  await fs.mkdir(outputDir, { recursive: true });
  const lastmod = new Date().toISOString().slice(0, 10);
  const sortedRoutes = [...PRERENDER_ROUTES].sort((a, b) => a.localeCompare(b));

  await fs.writeFile(path.join(outputDir, "sitemap.xml"), buildSitemapXml(sortedRoutes, lastmod), "utf8");
  await fs.writeFile(path.join(outputDir, "llms.txt"), buildLlmsTxt(sortedRoutes), "utf8");
  await fs.writeFile(path.join(outputDir, "robots.txt"), buildRobotsTxt(), "utf8");
}

const writeDist = process.argv.includes("--dist");

await assertRouteParity();
await writeSeoArtifacts(path.join(rootDir, "public"));
console.log("[seo] Wrote public/sitemap.xml, public/llms.txt, public/robots.txt");

if (writeDist) {
  await writeSeoArtifacts(path.join(rootDir, "dist"));
  console.log("[seo] Wrote dist/sitemap.xml, dist/llms.txt, dist/robots.txt");
}
