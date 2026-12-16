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
      runs.push(new TextRun({ text: token.slice(2, -2), bold: true }));
    } else if (token.startsWith('*')) {
      runs.push(new TextRun({ text: token.slice(1, -1), italics: true }));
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
  const rows = lines
    .filter((l) => !/^\|\s*[-:]+/.test(l))
    .map((l) =>
      l
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim().replace(/\\\|/g, '|'))
    );
  return rows;
}

function buildDocxFromMarkdown(title, meta, body) {
  const children = [
    new Paragraph({
      text: title,
      heading: HeadingLevel.TITLE,
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Format: ${meta.format || ''}  |  Archetype: ${meta.archetypeCode || ''}  |  Contract Types: ${meta.contractTypes || ''}  |  Source: WorkStatement.com`,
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

    // Markdown table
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

        // Add to CSV export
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
                          children: [
                            new TextRun({
                              text: cell,
                              bold: rIdx === 0,
                              size: 19,
                            }),
                          ],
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

    // Headings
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

    // Bullet item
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

    // Regular paragraph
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
          const s = String(cell ?? '');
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
    const title = meta.title || id;

    // 1. Clean Markdown download
    const mdOut = `# ${title}\n\n> Format: ${meta.format || ''} | Archetype: ${meta.archetypeCode || ''} | Contract Types: ${meta.contractTypes || ''} | Source: WorkStatement.com\n\n${body}\n`;
    fs.writeFileSync(path.join(OUT_DIR, `${id}.md`), mdOut, 'utf-8');

    // 2. Formatted Word (.docx) download
    const { doc, csvRows } = buildDocxFromMarkdown(title, meta, body);
    const buf = await Packer.toBuffer(doc);
    fs.writeFileSync(path.join(OUT_DIR, `${id}.docx`), buf);

    // 3. CSV tables export (WBS / CDRL / PRS)
    if (csvRows.length > 0) {
      fs.writeFileSync(path.join(OUT_DIR, `${id}-tables.csv`), toCsv(csvRows), 'utf-8');
    }

    count++;
  }

  console.log(`Generated downloadable .md, .docx, and .csv packs for ${count} templates in public/downloads/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
