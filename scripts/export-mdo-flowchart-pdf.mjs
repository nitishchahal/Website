import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";
import { pathToFileURL } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "docs", "mdo-order-workflow.html");
const pdfPath = path.join(root, "docs", "mdo-order-workflow.pdf");

const browser = await puppeteer.launch({
  headless: true,
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1200, deviceScaleFactor: 2 });

  await page.goto(pathToFileURL(htmlPath).href, {
    waitUntil: "networkidle0",
    timeout: 120000,
  });

  await page.waitForFunction(
    () => {
      const el = document.querySelector(".mermaid svg");
      return el && el.getBoundingClientRect().width > 100;
    },
    { timeout: 90000 }
  );

  const metrics = await page.evaluate(() => {
    const header = document.querySelector("header");
    const wrap = document.querySelector(".diagram-wrap");
    const svg = document.querySelector(".mermaid svg");
    const headerH = header?.offsetHeight ?? 0;
    const wrapW = Math.max(wrap?.scrollWidth ?? 0, svg?.scrollWidth ?? 1200);
    const wrapH = Math.max(wrap?.scrollHeight ?? 0, svg?.scrollHeight ?? 800);
    return {
      width: Math.ceil(wrapW + 48),
      height: Math.ceil(headerH + wrapH + 80),
    };
  });

  await page.pdf({
    path: pdfPath,
    width: `${Math.min(metrics.width, 12000)}px`,
    height: `${Math.min(metrics.height, 12000)}px`,
    printBackground: true,
    margin: { top: "12px", right: "12px", bottom: "12px", left: "12px" },
  });

  console.log(`PDF written: ${pdfPath}`);
} finally {
  await browser.close();
}
