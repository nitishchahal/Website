#!/usr/bin/env node
/**
 * Minimal .docx writer (Office Open XML) — no dependencies.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wP(text, bold = false) {
  const t = escapeXml(text);
  if (bold) {
    return `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${t}</w:t></w:r></w:p>`;
  }
  return `<w:p><w:r><w:t xml:space="preserve">${t}</w:t></w:r></w:p>`;
}

function wHeading(text, level) {
  const style = level === 1 ? 'Heading1' : level === 2 ? 'Heading2' : 'Heading3';
  return `<w:p><w:pPr><w:pStyle w:val="${style}"/></w:pPr><w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function wTable(headers, rows) {
  const colCount = headers.length;
  const colWidth = Math.floor(9000 / colCount);
  let grid = '';
  for (let i = 0; i < colCount; i++) grid += `<w:gridCol w:w="${colWidth}"/>`;

  function row(cells, header = false) {
    let tr = '<w:tr>';
    for (const cell of cells) {
      tr += '<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/></w:tcPr>';
      if (header) {
        tr += `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${escapeXml(cell)}</w:t></w:r></w:p>`;
      } else {
        tr += wP(cell);
      }
      tr += '</w:tc>';
    }
    tr += '</w:tr>';
    return tr;
  }

  let body = `<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>
    <w:top w:val="single" w:sz="4" w:space="0" w:color="auto"/>
    <w:left w:val="single" w:sz="4" w:space="0" w:color="auto"/>
    <w:bottom w:val="single" w:sz="4" w:space="0" w:color="auto"/>
    <w:right w:val="single" w:sz="4" w:space="0" w:color="auto"/>
    <w:insideH w:val="single" w:sz="4" w:space="0" w:color="auto"/>
    <w:insideV w:val="single" w:sz="4" w:space="0" w:color="auto"/>
  </w:tblBorders></w:tblPr><w:tblGrid>${grid}</w:tblGrid>`;
  body += row(headers, true);
  for (const r of rows) body += row(r);
  body += '</w:tbl>';
  return body;
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return ~c >>> 0;
}

function zipStore(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const [name, data] of files) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);
    localParts.push(local, data);

    const cen = Buffer.alloc(46 + nameBuf.length);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0, 8);
    cen.writeUInt16LE(0, 10);
    cen.writeUInt16LE(0, 12);
    cen.writeUInt16LE(0, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt16LE(0, 30);
    cen.writeUInt16LE(0, 32);
    cen.writeUInt16LE(0, 34);
    cen.writeUInt16LE(0, 36);
    cen.writeUInt32LE(0, 38);
    cen.writeUInt32LE(offset, 42);
    nameBuf.copy(cen, 46);
    centralParts.push(cen);
    offset += local.length + data.length;
  }
  const centralBuf = Buffer.concat(centralParts);
  const count = files.length;
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(count, 8);
  end.writeUInt16LE(count, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralBuf, end]);
}

const happyPath = [
  ['Asset PO / Orders', 'Submit', 'Locks sales editing; order enters workflow for accounting (invoice not sent yet).'],
  ['Accounting — PO Invoice & Payment', 'Start → PO Payment Review', 'Open invoice and pre-production payment work.'],
  ['PO Payment Review', 'Send to Customer', 'Invoice marked sent; payment verification enabled.'],
  ['PO Payment Review', 'Submit (verify approve)', 'Accounting approves payment; may prompt Ready For Production.'],
  ['PO Payment Review', 'Ready For Production', 'PO ready; production entries created → Asset Production Entry.'],
  ['Asset Production Entry', 'Save', 'Draft production (in progress).'],
  ['Asset Production Entry', 'Submit For Testing', 'Production complete → Asset Testing Entry.'],
  ['Asset Testing Entry', 'Submit For Accounting (pass)', 'QA finalized → pre-crating payment queue.'],
  ['Pre-Crating Payment Verification', 'Submit For Crating', 'Payment confirmed (paid in full) → Crating.'],
  ['Crating QA Checklist', 'Submit', 'Crating complete → Shipping.'],
  ['Shipping Info', 'Submit For Delivery', 'Shipment confirmed → Shipped.'],
];

const sections = [
  ['Asset PO / Orders', [
    ['Save', 'Keeps order as draft; sales can keep editing.'],
    ['Submit', 'Locks sales editing; order enters accounting workflow; invoice not sent yet.'],
    ['View', 'Read-only (or revision where allowed).'],
    ['Create Revision / Submit Revision', 'New revision draft and submit into workflow.'],
  ]],
  ['Accounting Dashboard — PO Invoice & Payment', [
    ['Start', 'Opens PO payment & invoice work (editable until accounting submits).'],
    ['View', 'Read-only after verify/reject.'],
    ['Send to Production', 'Ready for production + production placeholders → Asset Production Entry.'],
  ]],
  ['PO Payment Review', [
    ['Send to Customer', 'Invoice sent; unlocks payment verification.'],
    ['Save', 'Saves in-progress payment level and notes; does not finalize.'],
    ['Submit', 'Final approve or reject; locks form.'],
    ['Ready For Production', 'Marks ready and creates production entries.'],
    ['Send Back to PO', 'Returns order to sales as New Order for corrections.'],
  ]],
  ['Asset Production Entry', [
    ['Start', 'Opens form when PO is ready and payment verified.'],
    ['Save', 'Draft build (in progress).'],
    ['Submit For Testing', 'Sends unit to testing queue.'],
  ]],
  ['Asset Testing Entry', [
    ['Save', 'QA draft without finishing.'],
    ['Start Testing (per asset)', 'Required before final result.'],
    ['Submit For Accounting', 'Pass → pre-crating payment; Fail → stays in testing.'],
    ['Send Back to Production', 'Rework in production (fail, before pre-crating).'],
  ]],
  ['Pre-Crating Payment Verification', [
    ['Save', 'Draft payment terms, verification, notes, proof.'],
    ['Submit For Crating', 'Confirms payment when paid in full; unlocks crating.'],
  ]],
  ['Crating QA Checklist', [
    ['Save', 'Crating draft.'],
    ['Submit', 'Final crating; advances to shipping.'],
  ]],
  ['Shipping Info', [
    ['Save', 'Shipping details draft.'],
    ['Submit For Delivery', 'Confirms shipment; order Shipped.'],
  ]],
];

const statuses = [
  'New Order',
  'Sent to Customer',
  'Payment Partially Done / Payment Confirmed (accounting verify)',
  'Ready for Production',
  'In Production',
  'In Testing',
  'Payment Confirmation (post-QA, pre-crating)',
  'In Crating',
  'In Shipping',
  'Shipped',
];

const branches = [
  'PO Payment Review — Submit reject → may Send Back to PO for sales edits.',
  'PO Payment Review — Approve then skip Ready For Production → production blocked until Send to Production from accounting list.',
  'Testing — Fail → Send Back to Production or remain in testing.',
  'Pre-Crating — Partial/deposit → crating blocked until remaining balance paid and Submit For Crating again.',
];

let body = '';
body += wHeading('MDO Manufacturer Order Workflow', 1);
body += wP(`Generated: ${new Date().toISOString().slice(0, 10)}`);
body += wP(
  'Screen names and what happens when each button is clicked. Manufacturer path: PO → invoice/payment verification → production → testing → pre-crating payment → crating → shipping.',
);
body += wHeading('Happy path', 2);
body += wTable(['Screen', 'Button / action', 'What happens'], happyPath);
body += wHeading('Screen-by-screen buttons', 2);
for (const [title, rows] of sections) {
  body += wHeading(title, 3);
  body += wTable(['Button', 'What happens'], rows);
}
body += wHeading('Order status progression', 2);
for (const s of statuses) body += wP(`• ${s}`);
body += wHeading('Branch paths', 2);
for (const b of branches) body += wP(`• ${b}`);
body += wHeading('Full multi-role swimlane', 2);
body += wP(
  'See mdo-order-workflow.pdf and mdo-order-workflow.html in this docs folder for Dealer, Rep Group, GC, Installer, and Service swimlanes.',
);

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${body}<w:sectPr/></w:body>
</w:document>`;

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:b/><w:sz w:val="32"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:rPr><w:b/><w:sz w:val="24"/></w:rPr></w:style>
</w:styles>`;

const outPath = path.join(__dirname, 'mdo-manufacturer-workflow.docx');
const buf = zipStore([
  ['[Content_Types].xml', Buffer.from(contentTypes, 'utf8')],
  ['_rels/.rels', Buffer.from(rels, 'utf8')],
  ['word/_rels/document.xml.rels', Buffer.from(docRels, 'utf8')],
  ['word/document.xml', Buffer.from(documentXml, 'utf8')],
  ['word/styles.xml', Buffer.from(styles, 'utf8')],
]);
fs.writeFileSync(outPath, buf);
console.log('Wrote', outPath);
