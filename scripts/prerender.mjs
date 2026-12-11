import puppeteer from "puppeteer";
import { spawn } from "child_process";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { PRERENDER_ROUTES } from "../seo/prerenderRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const port = 4173;
const baseUrl = `http://127.0.0.1:${port}`;

async function waitForServer(timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/`);
      if (res.ok) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Preview server did not become ready in time.");
}

function startPreview() {
  return spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    ["vite", "preview", "--port", String(port), "--strictPort"],
    { cwd: rootDir, stdio: "pipe", shell: false, detached: true }
  );
}

function routeToFile(route) {
  if (route === "/") return path.join(distDir, "index.html");
  const clean = route.replace(/^\//, "").replace(/\/$/, "");
  return path.join(distDir, clean, "index.html");
}

async function waitForRouteMeta(page, route) {
  await page.waitForFunction(
    (expectedRoute) => {
      const canonicals = document.querySelectorAll('link[rel="canonical"]');
      const href = canonicals[canonicals.length - 1]?.href || "";
      if (!href) return false;
      if (expectedRoute === "/") {
        return /swapinfotech\.com\/?$/.test(href);
      }
      return href.includes(expectedRoute);
    },
    { timeout: 60000 },
    route
  );
}

async function renderRoute(page, route) {
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => true });
  });

  if (route === "/") {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle2", timeout: 90000 });
  } else {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle2", timeout: 90000 });
    await page.evaluate((path) => {
      window.history.pushState({}, "", path);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }, route);
  }

  await waitForRouteMeta(page, route);
  await new Promise((r) => setTimeout(r, 750));
}

const preview = startPreview();

try {
  await waitForServer();
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  for (const route of PRERENDER_ROUTES) {
    try {
      const page = await browser.newPage();
      await renderRoute(page, route);
      const html = await page.content();
      const outFile = routeToFile(route);
      await fs.mkdir(path.dirname(outFile), { recursive: true });
      await fs.writeFile(outFile, html, "utf8");
      await page.close();
      console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
    } catch (err) {
      console.warn(`Prerender skipped ${route}: ${err.message}`);
    }
  }

  await browser.close();
} finally {
  if (preview.pid) {
    try {
      process.kill(-preview.pid, "SIGTERM");
    } catch {
      try {
        preview.kill("SIGTERM");
      } catch {
        /* preview may already have exited */
      }
    }
  }
}
