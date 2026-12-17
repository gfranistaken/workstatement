import fs from 'node:fs';
import path from 'node:path';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
} from 'docx';

const TEMPLATES_DIR = path.resolve('src/content/templates');
const OUT_DIR = path.resolve('public/downloads');
fs.mkdirSync(OUT_DIR, { recursive: true });

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) {
      meta[m[1]] = m[2].replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"');
    }
  }
  return { meta, body: match[2].trim() };
}

/**
 * Strip website-only guidance callouts so downloaded .docx / .md are 100% solicitation-ready.
 */
function stripWebsiteMeta(body) {
  const lines = body.split(/\r?\n/);
  const out = [];
  let skippingBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('<!-- ws-meta-start -->')) {
      skippingBlock = true;
      continue;
    }
    if (line.includes('<!-- ws-meta-end -->')) {
      skippingBlock = false;
      continue;
    }
    if (skippingBlock) continue;

    // Strip any website-only guidance callouts or tailoring toggle sections
    if (/workstatement\.com|Practitioner (Guidance Box|Callout)|Improvements Over Raw Reference File|Tailoring Toggles|Usage Note for Website|Illustrative Scenario:/i.test(line)) {
      // Skip following bullet list belonging to this website callout
      while (i + 1 < lines.length && (/^\s*[-*]\s+/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
        if (lines[i + 1].trim() === '' && i + 2 < lines.length && !/^\s*[-*]\s+/.test(lines[i + 2])) break;
        i++;
      }
      continue;
    }
    if (/^- \*\*Archetype:\*\*/i.test(line)) continue;
    out.push(line);
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Rosetta Stone Commercial B2B translator for dual-sector downloads.
 */
const COMMERCIAL_REPLACEMENTS = [
  [/Contracting Officer's Representative \(COR\)/g, 'Technical Project Monitor (TPM)'],
  [/Contracting Officer \(CO\s*\/\s*KO\)/g, 'Procurement Lead'],
  [/Contracting Officer \(CO\)/g, 'Procurement Lead'],
  [/Government Program Team \(GPT\)/g, 'Customer Core Team'],
  [/Contract Data Requirements List \(CDRL\)/g, 'Supplier Data Requirements List (SDRL)'],
  [/Performance Requirements Summary \(PRS\)/g, 'Service Level Agreement (SLA) Matrix'],
  [/Quality Assurance Surveillance Plan \(QASP\)/g, 'Buyer Governance & Acceptance Audit Plan'],
  [/Government Rights in Data \(GRID\)/g, 'Background & Foreground IP Rights Schedule'],
  [/Government Furnished Property \(GFP\)/g, 'Customer Furnished Property (CFP)'],
  [/Government Furnished Equipment \(GFE\)/g, 'Customer Furnished Equipment (CFE)'],
  [/Government Furnished Information \(GFI\)/g, 'Customer Furnished Information (CFI)'],
  [/Data Item Description \(DID\)/g, 'Deliverable Format Specification'],
  [/\bCDRL\s*\/\s*SDRL\b/g, 'SDRL'],
  [/\bCDRLs?\b/g, (m) => (m.endsWith('s') ? 'SDRLs' : 'SDRL')],
  [/\bCLINs?\b/g, (m) => (m.endsWith('s') ? 'Stage-Gate Milestones' : 'Stage-Gate Milestone')],
  [/\bCOR\b/g, 'TPM'],
  [/\bQASP\b/g, 'Buyer Audit Plan'],
  [/\bGFP\/GFE\/GFI\b/g, 'CFP/CFE/CFI'],
  [/\bGFP\b/g, 'CFP'],
  [/\bGFE\b/g, 'CFE'],
  [/\bGFI\b/g, 'CFI'],
  [/\bGRID\b/g, 'IP Rights Schedule'],
];

function toCommercial(text) {
  let out = text;
  for (const [pattern, replacement] of COMMERCIAL_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function parseInlineRuns(text) {
  const runs = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) {
      runs.push(new TextRun({ text: text.slice(lastIndex, m.index) }));
    }
    const token = m[0];
    if (token.startsWith('**')) {
      runs.push(new TextRun({ text: token.slice(2, -2).replace(/`/g, ''), bold: true }));
    } else if (token.startsWith('*')) {
      runs.push(new TextRun({ text: token.slice(1, -1).replace(/`/g, ''), italics: true }));
    } else if (token.startsWith('`')) {
      runs.push(new TextRun({ text: token.slice(1, -1), font: 'Courier New' }));
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    runs.push(new TextRun({ text: text.slice(lastIndex) }));
  }
  return runs.length ? runs : [new TextRun({ text })];
}

function parseTableBlock(lines) {
  return lines
    .filter((l) => !/^\|\s*(?::?-{2,}:?\s*\|)+$/.test(l.trim()))
    .map((l) =>
      l
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim().replace(/\\\|/g, '|'))
    );
}

function buildDocxFromMarkdown(title, meta, body, sectorLabel) {
  const children = [
    new Paragraph({
      text: title,
      heading: HeadingLevel.TITLE,
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Format: ${meta.format || ''}  |  Edition: ${sectorLabel}  |  Contract Types: ${meta.contractTypes || ''}  |  Source: WorkStatement.com`,
          italics: true,
          color: '64748B',
          size: 18,
        }),
      ],
      spacing: { after: 300 },
    }),
  ];

  const lines = body.split(/\r?\n/);
  const csvRows = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const rows = parseTableBlock(tableLines);
      if (rows.length > 0) {
        const colCount = Math.max(...rows.map((r) => r.length));
        const normalized = rows.map((r) => {
          const copy = [...r];
          while (copy.length < colCount) copy.push('');
          return copy;
        });

        csvRows.push(...normalized, []);

        const docxTable = new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: normalized.map(
            (row, rIdx) =>
              new TableRow({
                tableHeader: rIdx === 0,
                children: row.map(
                  (cell) =>
                    new TableCell({
                      shading:
                        rIdx === 0
                          ? { type: ShadingType.CLEAR, fill: 'F1F5F9' }
                          : undefined,
                      borders: {
                        top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
                        bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
                        left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
                        right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
                      },
                      children: [
                        new Paragraph({
                          children: rIdx === 0
                            ? [new TextRun({ text: cell.replace(/\*\*|`/g, ''), bold: true, size: 19 })]
                            : parseInlineRuns(cell).map((r) => r),
                          spacing: { before: 60, after: 60 },
                        }),
                      ],
                    })
                ),
              })
          ),
        });
        children.push(docxTable);
        children.push(new Paragraph({ text: '', spacing: { after: 120 } }));
      }
      continue;
    }

    const hMatch = line.match(/^(#{1,5})\s+(.*)$/);
    if (hMatch) {
      const levelMap = {
        1: HeadingLevel.HEADING_1,
        2: HeadingLevel.HEADING_2,
        3: HeadingLevel.HEADING_3,
        4: HeadingLevel.HEADING_4,
        5: HeadingLevel.HEADING_5,
      };
      children.push(
        new Paragraph({
          text: hMatch[2].replace(/\*\*/g, ''),
          heading: levelMap[hMatch[1].length] || HeadingLevel.HEADING_3,
          spacing: { before: 240, after: 100 },
        })
      );
      i++;
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      children.push(
        new Paragraph({
          children: parseInlineRuns(line.slice(2)),
          bullet: { level: 0 },
          spacing: { after: 60 },
        })
      );
      i++;
      continue;
    }

    children.push(
      new Paragraph({
        children: parseInlineRuns(line),
        spacing: { after: 120 },
      })
    );
    i++;
  }

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Calibri', size: 21 },
        },
      },
    },
    sections: [{ children }],
  });

  return { doc, csvRows };
}

function toCsv(rows) {
  return rows
    .map((r) =>
      r
        .map((cell) => {
          let s = String(cell ?? '');
          if (/^[=+\-@]/.test(s)) s = `'${s}`;
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(',')
    )
    .join('\n');
}

async function main() {
  const files = fs.readdirSync(TEMPLATES_DIR).filter((f) => f.endsWith('.md')).sort();
  let count = 0;

  for (const file of files) {
    const id = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(TEMPLATES_DIR, file), 'utf-8');
    const { meta, body } = parseFrontmatter(raw);
    const cleanBody = stripWebsiteMeta(body);
    const title = meta.title || id;

    // 1. Gov Edition (.md, .docx, -tables.csv)
    const govEdition = meta.editionLabel || 'Government (FAR / DoD)';
    const govMd = `# ${title}\n\n> Format: ${meta.format || ''} | Edition: ${govEdition} | Contract Types: ${meta.contractTypes || ''} | Source: WorkStatement.com\n\n${cleanBody}\n`;
    fs.writeFileSync(path.join(OUT_DIR, `${id}.md`), govMd, 'utf-8');

    const govRes = buildDocxFromMarkdown(title, meta, cleanBody, govEdition);
    fs.writeFileSync(path.join(OUT_DIR, `${id}.docx`), await Packer.toBuffer(govRes.doc));
    if (govRes.csvRows.length > 0) {
      fs.writeFileSync(path.join(OUT_DIR, `${id}-tables.csv`), toCsv(govRes.csvRows), 'utf-8');
    }

    // 2. Commercial B2B Edition (-commercial.md, -commercial.docx)
    const commBody = toCommercial(cleanBody);
    const commMd = `# ${title}\n\n> Format: ${meta.format || ''} | Edition: Commercial (B2B / MSA) | Contract Types: ${meta.contractTypes || ''} | Source: WorkStatement.com\n\n${commBody}\n`;
    fs.writeFileSync(path.join(OUT_DIR, `${id}-commercial.md`), commMd, 'utf-8');

    const commRes = buildDocxFromMarkdown(title, meta, commBody, 'Commercial (B2B / MSA)');
    fs.writeFileSync(path.join(OUT_DIR, `${id}-commercial.docx`), await Packer.toBuffer(commRes.doc));

    count++;
  }

  console.log(`Generated clean Gov FAR + Commercial B2B downloadable packs for ${count} templates in public/downloads/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
