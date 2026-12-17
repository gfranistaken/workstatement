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
  TableOfContents,
  Header,
  Footer,
  PageNumber,
  AlignmentType,
  LineRuleType,
  TabStopType,
  VerticalAlign,
  WidthType,
  BorderStyle,
  ShadingType,
} from 'docx';

const TEMPLATES_DIR = path.resolve('src/content/templates');
const OUT_DIR = path.resolve('public/downloads');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Executive design tokens
const THEME = {
  font: 'Calibri',
  navy: '0F2942',      // Primary headings & table headers
  navyMid: '1E3A5F',   // Heading 2
  slateDark: '1E293B', // Body copy
  slateMid: '334155',  // Heading 3
  slateMuted: '64748B',// Headers, footers, metadata labels
  emerald: '047857',   // Document type eyebrow accent
  border: 'CBD5E1',    // Hairline table & rule borders
  borderLight: 'E2E8F0',
  tint: 'F8FAFC',      // Zebra stripe & metadata label fill
  calloutBg: 'F1F5F9', // Blockquote callout fill
};

const CELL_MARGINS = { top: 80, bottom: 80, left: 110, right: 110 };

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

    if (/workstatement\.com|Practitioner (Guidance Box|Callout)|Improvements Over Raw Reference File|Tailoring Toggles|Usage Note for Website|Illustrative Scenario:/i.test(line)) {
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

/**
 * Parse inline markdown (**bold**, *italic*, `code`) into unified Calibri TextRuns.
 * Never uses Courier New — inline code/standards render cleanly in the body font.
 */
function parseInlineRuns(text, baseOpts = {}) {
  const runs = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) {
      runs.push(
        new TextRun({
          text: text.slice(lastIndex, m.index),
          font: THEME.font,
          ...baseOpts,
        })
      );
    }
    const token = m[0];
    if (token.startsWith('**')) {
      runs.push(
        new TextRun({
          text: token.slice(2, -2).replace(/`/g, ''),
          font: THEME.font,
          bold: true,
          ...baseOpts,
        })
      );
    } else if (token.startsWith('*')) {
      runs.push(
        new TextRun({
          text: token.slice(1, -1).replace(/`/g, ''),
          font: THEME.font,
          italics: true,
          ...baseOpts,
        })
      );
    } else if (token.startsWith('`')) {
      runs.push(
        new TextRun({
          text: token.slice(1, -1),
          font: THEME.font,
          color: baseOpts.color || THEME.navy,
          ...baseOpts,
        })
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    runs.push(
      new TextRun({
        text: text.slice(lastIndex),
        font: THEME.font,
        ...baseOpts,
      })
    );
  }
  return runs.length
    ? runs
    : [new TextRun({ text, font: THEME.font, ...baseOpts })];
}

function stripMarkdown(str) {
  return str.replace(/\*\*|\*|`/g, '').trim();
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

/**
 * Split a comma-separated list of standards while respecting parentheses.
 */
function splitRespectingParens(str) {
  const parts = [];
  let cur = '';
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    if (ch === ',' && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

/**
 * Parse a single standard item like "`MIL-STD-810H` / `MIL-STD-461G` (Tailored Env/EMI)"
 * into { doc, scope }.
 */
function splitStandardAndScope(rawItem) {
  let clean = rawItem.replace(/^and\s+/i, '').replace(/\.$/, '').trim();
  // Match trailing parenthetical explanation
  const m = clean.match(/^(.*?)\s*\(([^()]+)\)$/);
  if (m && m[1].trim().length > 0) {
    return { doc: stripMarkdown(m[1]), scope: stripMarkdown(m[2]) };
  }
  return { doc: stripMarkdown(clean), scope: 'Applicable per Section 3.0' };
}

/**
 * Build a sleek, executive-styled Word table.
 */
function createStyledTable(headers, bodyRows, colWidthsPct = null) {
  const allRows = [headers, ...bodyRows];
  const colCount = headers.length;
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: allRows.map(
      (row, rIdx) =>
        new TableRow({
          tableHeader: rIdx === 0,
          cantSplit: true,
          children: row.map((cell, cIdx) => {
            const widthProp =
              colWidthsPct && colWidthsPct[cIdx]
                ? { size: colWidthsPct[cIdx], type: WidthType.PERCENTAGE }
                : { size: Math.floor(100 / colCount), type: WidthType.PERCENTAGE };

            return new TableCell({
              width: widthProp,
              verticalAlign: VerticalAlign.CENTER,
              margins: CELL_MARGINS,
              shading:
                rIdx === 0
                  ? { type: ShadingType.CLEAR, fill: THEME.navy }
                  : rIdx % 2 === 0
                    ? { type: ShadingType.CLEAR, fill: THEME.tint }
                    : undefined,
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: rIdx === 0 ? THEME.navy : THEME.border },
                bottom: { style: BorderStyle.SINGLE, size: rIdx === 0 ? 8 : 4, color: rIdx === 0 ? THEME.navy : THEME.border },
                left: { style: BorderStyle.SINGLE, size: 4, color: rIdx === 0 ? THEME.navy : THEME.borderLight },
                right: { style: BorderStyle.SINGLE, size: 4, color: rIdx === 0 ? THEME.navy : THEME.borderLight },
              },
              children: [
                new Paragraph({
                  children:
                    rIdx === 0
                      ? [
                          new TextRun({
                            text: stripMarkdown(cell),
                            font: THEME.font,
                            bold: true,
                            color: 'FFFFFF',
                            size: 18,
                          }),
                        ]
                      : parseInlineRuns(cell, { size: 18, color: THEME.slateDark }),
                  spacing: { before: 20, after: 20, line: 240, lineRule: LineRuleType.AUTO },
                }),
              ],
            });
          }),
        })
    ),
  });
}

/**
 * Build the compact 2-column executive metadata table at the top of page 1.
 */
function createMetadataTable(pairs) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: pairs.map(
      ([label, value]) =>
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 28, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 60, bottom: 60, left: 100, right: 100 },
              shading: { type: ShadingType.CLEAR, fill: THEME.tint },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                left: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                right: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
              },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: label,
                      font: THEME.font,
                      bold: true,
                      size: 18,
                      color: THEME.navyMid,
                    }),
                  ],
                  spacing: { before: 10, after: 10 },
                }),
              ],
            }),
            new TableCell({
              width: { size: 72, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 60, bottom: 60, left: 100, right: 100 },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                left: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
                right: { style: BorderStyle.SINGLE, size: 4, color: THEME.borderLight },
              },
              children: [
                new Paragraph({
                  children: parseInlineRuns(value, { size: 18, color: THEME.slateDark }),
                  spacing: { before: 10, after: 10 },
                }),
              ],
            }),
          ],
        })
    ),
  });
}

function buildDocxFromMarkdown(title, meta, body, sectorLabel) {
  const rawLines = body.split(/\r?\n/);

  // Pre-scan top header lines (## STATEMENT OF..., ### [Program Title], and metadata bullets)
  // so we can promote them into a crisp Executive Title & Metadata Block without duplication.
  let docTypeBanner = meta.format ? `${meta.format}` : 'WORK STATEMENT';
  let programSubtitle = '';
  const extractedMeta = [];
  let startIdx = 0;

  while (startIdx < rawLines.length) {
    const l = rawLines[startIdx].trim();
    if (!l) {
      startIdx++;
      continue;
    }
    if (/^##\s+/.test(l) && startIdx < 6) {
      docTypeBanner = stripMarkdown(l.replace(/^##\s+/, ''));
      startIdx++;
      continue;
    }
    if (/^###\s+/.test(l) && !/^###\s+(1\.0|2\.0|3\.0|4\.0|5\.0|Appendix)/i.test(l) && startIdx < 10) {
      programSubtitle = stripMarkdown(l.replace(/^###\s+/, ''));
      startIdx++;
      continue;
    }
    const metaBullet = l.match(/^-\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/);
    if (
      metaBullet &&
      /Solicitation|Contract|Agreement|RPP|Authority|Date|Prepared By|Issued By/i.test(metaBullet[1]) &&
      startIdx < 16
    ) {
      extractedMeta.push([metaBullet[1].replace(/:$/, '').trim(), metaBullet[2].trim()]);
      startIdx++;
      continue;
    }
    break;
  }

  // Clean display title: strip trailing "— Statement of Work (SOW)" etc. if redundant with eyebrow
  const cleanTitle = title.replace(/\s*—\s*(Statement of Objectives|Statement of Work|Performance Work Statement|Milestone PWS|SOW|PWS|SOO).*$/i, '').trim() || title;

  const children = [
    // Eyebrow
    new Paragraph({
      children: [
        new TextRun({
          text: `${docTypeBanner.toUpperCase()}  ·  ${sectorLabel.toUpperCase()}`,
          font: THEME.font,
          bold: true,
          size: 17,
          color: THEME.emerald,
        }),
      ],
      spacing: { before: 0, after: 50 },
    }),
    // Compact, tight-leading Executive Title
    new Paragraph({
      children: [
        new TextRun({
          text: cleanTitle,
          font: THEME.font,
          bold: true,
          size: 36, // 18pt
          color: THEME.navy,
        }),
      ],
      spacing: { before: 0, after: programSubtitle ? 60 : 120, line: 255, lineRule: LineRuleType.AUTO },
    }),
  ];

  if (programSubtitle) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: programSubtitle,
            font: THEME.font,
            size: 22, // 11pt
            color: THEME.slateMuted,
          }),
        ],
        spacing: { before: 0, after: 140, line: 260, lineRule: LineRuleType.AUTO },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 12, color: THEME.navy, space: 6 },
        },
      })
    );
  }

  // Executive Metadata Grid
  const metaRows = [
    ...extractedMeta,
    ['Document Format', `${meta.format || ''} (${sectorLabel})`],
    ...(meta.contractTypes ? [['Contract Types', meta.contractTypes]] : []),
  ];
  children.push(createMetadataTable(metaRows));
  children.push(new Paragraph({ text: '', spacing: { after: 120 } }));

  // Native Word Table of Contents (auto-updates on open in Word)
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'TABLE OF CONTENTS',
          font: THEME.font,
          bold: true,
          size: 18,
          color: THEME.navy,
        }),
      ],
      spacing: { before: 60, after: 60 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: THEME.border, space: 4 },
      },
    })
  );
  children.push(
    new TableOfContents('Table of Contents', {
      hyperlink: true,
      headingStyleRange: '1-3',
    })
  );
  children.push(new Paragraph({ text: '', spacing: { after: 160 } }));

  // Body parsing
  const csvRows = [];
  let i = startIdx;
  let inSection2 = false;

  while (i < rawLines.length) {
    const line = rawLines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // Markdown horizontal rule -> subtle spacing
    if (/^---+$/.test(line)) {
      i++;
      continue;
    }

    // Markdown Table
    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('|')) {
        tableLines.push(rawLines[i].trim());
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
        children.push(createStyledTable(normalized[0], normalized.slice(1)));
        children.push(new Paragraph({ text: '', spacing: { after: 100 } }));
      }
      continue;
    }

    // Headings: map ### (1.0, 2.0, Appendix) -> H1, #### (1.1, 3.1) -> H2, ##### (3.1.1) -> H3
    const hMatch = line.match(/^(#{1,5})\s+(.*)$/);
    if (hMatch) {
      const hashes = hMatch[1].length;
      const headingText = hMatch[2].trim();

      if (/^2\.0\s+Applicable Documents/i.test(stripMarkdown(headingText))) {
        inSection2 = true;
      } else if (hashes <= 3) {
        inSection2 = false;
      }

      let headingLevel = HeadingLevel.HEADING_1;
      let headingOpts = { color: THEME.navy, bold: true, size: 25 };
      let spacing = { before: 260, after: 90, line: 260, lineRule: LineRuleType.AUTO };
      let border = { bottom: { style: BorderStyle.SINGLE, size: 6, color: THEME.border, space: 4 } };

      if (hashes === 4) {
        headingLevel = HeadingLevel.HEADING_2;
        headingOpts = { color: THEME.navyMid, bold: true, size: 21 };
        spacing = { before: 190, after: 60, line: 260, lineRule: LineRuleType.AUTO };
        border = undefined;
      } else if (hashes >= 5) {
        headingLevel = HeadingLevel.HEADING_3;
        headingOpts = { color: THEME.slateMid, bold: true, size: 20 };
        spacing = { before: 130, after: 40, line: 260, lineRule: LineRuleType.AUTO };
        border = undefined;
      }

      children.push(
        new Paragraph({
          children: parseInlineRuns(headingText, headingOpts),
          heading: headingLevel,
          keepNext: true,
          spacing,
          border,
        })
      );
      i++;
      continue;
    }

    // Section 2.0 Applicable Documents bullet list -> Structured 3-Column Reference Table!
    if (inSection2 && (line.startsWith('- ') || line.startsWith('* '))) {
      const refRows = [];
      while (i < rawLines.length && (rawLines[i].trim().startsWith('- ') || rawLines[i].trim().startsWith('* '))) {
        const bulletText = rawLines[i].trim().slice(2).trim();
        const catMatch = bulletText.match(/^\*\*([^*]+?):?\*\*:?\s*(.*)$/);
        if (catMatch) {
          const category = catMatch[1].replace(/:$/, '').trim();
          const items = splitRespectingParens(catMatch[2]);
          for (const item of items) {
            const { doc, scope } = splitStandardAndScope(item);
            refRows.push([category, doc, scope]);
          }
        } else {
          const { doc, scope } = splitStandardAndScope(bulletText);
          refRows.push(['Reference', doc, scope]);
        }
        i++;
      }
      if (refRows.length > 0) {
        children.push(
          createStyledTable(
            ['Category', 'Document / Standard', 'Applicability & Context'],
            refRows,
            [26, 36, 38]
          )
        );
        children.push(new Paragraph({ text: '', spacing: { after: 100 } }));
      }
      continue;
    }

    // Blockquote Callout (> ...)
    if (line.startsWith('> ')) {
      const quoteLines = [];
      while (i < rawLines.length && rawLines[i].trim().startsWith('> ')) {
        quoteLines.push(rawLines[i].trim().slice(2).trim());
        i++;
      }
      children.push(
        new Paragraph({
          children: parseInlineRuns(quoteLines.join(' '), { size: 19, color: THEME.slateDark }),
          shading: { type: ShadingType.CLEAR, fill: THEME.calloutBg },
          indent: { left: 180, right: 140 },
          border: {
            left: { style: BorderStyle.SINGLE, size: 24, color: THEME.navy, space: 8 },
          },
          spacing: { before: 100, after: 120, line: 270, lineRule: LineRuleType.AUTO },
        })
      );
      continue;
    }

    // Standard Bullet List
    if (line.startsWith('- ') || line.startsWith('* ')) {
      children.push(
        new Paragraph({
          children: parseInlineRuns(line.slice(2), { size: 20, color: THEME.slateDark }),
          bullet: { level: 0 },
          spacing: { after: 60, line: 270, lineRule: LineRuleType.AUTO },
        })
      );
      i++;
      continue;
    }

    // Standard Body Paragraph
    children.push(
      new Paragraph({
        children: parseInlineRuns(line, { size: 20, color: THEME.slateDark }),
        spacing: { after: 100, line: 276, lineRule: LineRuleType.AUTO },
      })
    );
    i++;
  }

  // Running Header (pages 2+) and Footer (all pages)
  const headerShort = cleanTitle.length > 55 ? cleanTitle.slice(0, 52) + '…' : cleanTitle;
  const runningHeader = new Header({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: 9792 }], // 6.8" content width
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: THEME.border, space: 4 } },
        children: [
          new TextRun({ text: headerShort, font: THEME.font, size: 17, color: THEME.slateMuted }),
          new TextRun({ text: `\t${meta.format || ''}  ·  ${sectorLabel}`, font: THEME.font, size: 17, color: THEME.slateMuted }),
        ],
      }),
    ],
  });

  const runningFooter = new Footer({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: 9792 }],
        border: { top: { style: BorderStyle.SINGLE, size: 4, color: THEME.border, space: 4 } },
        children: [
          new TextRun({ text: 'WorkStatement.com  ·  Sanitized Practitioner Template', font: THEME.font, size: 17, color: THEME.slateMuted }),
          new TextRun({ text: '\tPage ', font: THEME.font, size: 17, color: THEME.slateMuted }),
          new TextRun({ children: [PageNumber.CURRENT], font: THEME.font, size: 17, color: THEME.slateMuted }),
          new TextRun({ text: ' of ', font: THEME.font, size: 17, color: THEME.slateMuted }),
          new TextRun({ children: [PageNumber.TOTAL_PAGES], font: THEME.font, size: 17, color: THEME.slateMuted }),
        ],
      }),
    ],
  });

  const doc = new Document({
    features: {
      updateFields: true,
    },
    styles: {
      default: {
        document: {
          run: { font: THEME.font, size: 20, color: THEME.slateDark },
          paragraph: {
            spacing: { line: 276, lineRule: LineRuleType.AUTO, after: 100 },
          },
        },
        heading1: {
          run: { font: THEME.font, size: 25, bold: true, color: THEME.navy },
          paragraph: { spacing: { before: 260, after: 90 }, keepNext: true },
        },
        heading2: {
          run: { font: THEME.font, size: 21, bold: true, color: THEME.navyMid },
          paragraph: { spacing: { before: 190, after: 60 }, keepNext: true },
        },
        heading3: {
          run: { font: THEME.font, size: 20, bold: true, color: THEME.slateMid },
          paragraph: { spacing: { before: 130, after: 40 }, keepNext: true },
        },
      },
    },
    sections: [
      {
        properties: {
          titlePage: true,
          page: {
            size: { width: 12240, height: 15840 }, // US Letter 8.5 x 11 in
            margin: { top: 1224, right: 1224, bottom: 1224, left: 1224 }, // 0.85 in
          },
        },
        headers: {
          default: runningHeader,
          first: new Header({ children: [] }),
        },
        footers: {
          default: runningFooter,
          first: runningFooter,
        },
        children,
      },
    ],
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

  console.log(`Generated clean Gov + Commercial downloadable packs for ${count} templates in public/downloads/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
