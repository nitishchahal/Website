import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  ImageRun,
  AlignmentType,
  PageOrientation,
  convertInchesToTwip,
  WidthType,
  Table,
  TableRow,
  TableCell,
  BorderStyle,
} from "docx";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "docs", "mdo-order-workflow.html");
const pngPath = path.join(root, "docs", ".mdo-flowchart-export.png");
const docxPath = path.join(root, "docs", "mdo-order-workflow.docx");

const EMU_PER_PIXEL = 9525;
const PAGE_CONTENT_WIDTH_PX = 720;

async function captureFlowchartPng() {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/bin/google-chrome",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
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

    const box = await page.evaluate(() => {
      const wrap = document.querySelector(".diagram-wrap");
      const rect = wrap.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: wrap.scrollWidth,
        height: wrap.scrollHeight,
      };
    });

    await page.setViewport({
      width: Math.ceil(box.width + 80),
      height: Math.ceil(box.height + 200),
      deviceScaleFactor: 2,
    });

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

    const element = await page.$(".diagram-wrap");
    await element.screenshot({ path: pngPath, type: "png" });

    const meta = await page.evaluate(() => {
      const wrap = document.querySelector(".diagram-wrap");
      return { width: wrap.scrollWidth, height: wrap.scrollHeight };
    });

    return meta;
  } finally {
    await browser.close();
  }
}

function cell(text, bold = false) {
  return new TableCell({
    width: { size: 50, type: WidthType.PERCENTAGE },
    children: [
      new Paragraph({
        children: [new TextRun({ text, bold, size: 22 })],
      }),
    ],
  });
}

function tableRow(col1, col2) {
  return new TableRow({
    children: [cell(col1, true), cell(col2)],
  });
}

async function buildDocx(imageBuffer, imgWidthPx, imgHeightPx) {
  const scale = PAGE_CONTENT_WIDTH_PX / imgWidthPx;
  const displayW = Math.round(PAGE_CONTENT_WIDTH_PX * EMU_PER_PIXEL);
  const displayH = Math.round(imgHeightPx * scale * EMU_PER_PIXEL);

  const stageRows = [
    ["Dealer submits order", "ORDER_SUBMITTED"],
    ["Asset PO created", "PO_CREATED"],
    ["PO invoice payment verified", "PO_PAYMENT_VERIFIED"],
    ["Production entry", "IN_PRODUCTION"],
    ["Testing entry", "TESTING_COMPLETE"],
    ["Pre-crating payment verified", "PRE_CRATE_PAYMENT_VERIFIED"],
    ["Crating", "CRATED"],
    ["Shipping", "SHIPPED"],
    ["Dealer approves GC package", "GC_WORK_AUTHORIZED"],
    ["Contractor work complete", "CONTRACTOR_WORK_COMPLETE"],
    ["Dealer approves installer quote", "INSTALLATION_AUTHORIZED"],
    ["Installation complete", "INSTALLATION_COMPLETE"],
    ["Service ticket", "SERVICE_OPEN (linked order/asset)"],
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.75),
              right: convertInchesToTwip(0.75),
              bottom: convertInchesToTwip(0.75),
              left: convertInchesToTwip(0.75),
            },
          },
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            children: [new TextRun("MDO Order Workflow")],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [
              new TextRun({
                text: "End-to-end swimlane flowchart — Manufacturer, Dealer, Rep Group, General Contractor, Installer, Service Team",
                italics: true,
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Overview")],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: "This document describes the MDO order lifecycle from dealer order submission through asset production, shipping, contractor and installer work (with dealer approvals), and post-installation service tickets linked to the same order and asset.",
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Actors (swimlanes)")],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              tableRow("Manufacturer", "Asset PO, invoicing, payment checks, production, testing, pre-crating payment, crating, shipping"),
              tableRow("Dealer", "Multi-location ordering, tracking, approval gates for GC and installer quotations"),
              tableRow("Rep Group", "App + email alerts on stage changes; email comment/reply; status on every notification"),
              tableRow("General Contractor", "Quotation + invoice to dealer; work starts after dealer approval"),
              tableRow("Installer", "Quotation to dealer; installation starts after dealer approval"),
              tableRow("Service Team", "Service ticket after installation, linked to the same order / asset"),
            ],
          }),
          new Paragraph({ spacing: { before: 240 } }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Key business rules")],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "1. One dealer can have multiple locations; orders are placed from a selected location and tracked centrally.",
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "2. Rep Group receives in-app and email notifications on relevant stage changes, always showing current order stage/status; email replies sync to the order activity log.",
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "3. Dealer approval of GC quotation/invoice authorizes contractor work; dealer approval of installer quotation authorizes installation.",
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [
              new TextRun({
                text: "4. After installation, service tickets remain tied to the originating Order ID and Asset ID.",
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Flowchart")],
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: "Legend: blue = Rep Group stage alert; amber = decision/approval; purple = status milestone; green = order/asset linkage.",
                size: 20,
                italics: true,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new ImageRun({
                data: imageBuffer,
                transformation: { width: displayW, height: displayH },
                type: "png",
              }),
            ],
          }),
        ],
      },
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.75),
              right: convertInchesToTwip(0.75),
              bottom: convertInchesToTwip(0.75),
              left: convertInchesToTwip(0.75),
            },
          },
        },
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Stage → status reference")],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Step", bold: true })] })],
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "Status (Rep Group / Dealer)", bold: true })],
                      }),
                    ],
                  }),
                ],
              }),
              ...stageRows.map(
                ([step, status]) =>
                  new TableRow({
                    children: [
                      new TableCell({ children: [new Paragraph({ children: [new TextRun(step)] })] }),
                      new TableCell({ children: [new Paragraph({ children: [new TextRun(status)] })] }),
                    ],
                  })
              ),
            ],
          }),
          new Paragraph({ spacing: { before: 360 } }),
          new Paragraph({
            children: [
              new TextRun({
                text: "Source diagram: docs/diagrams/mdo-order-workflow.mmd · Generated for MDO business and development documentation.",
                size: 18,
                italics: true,
                color: "666666",
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(docxPath, buffer);
  console.log(`Word document written: ${docxPath}`);
}

const meta = await captureFlowchartPng();
const imageBuffer = fs.readFileSync(pngPath);
await buildDocx(imageBuffer, meta.width * 2, meta.height * 2);
fs.unlinkSync(pngPath);
