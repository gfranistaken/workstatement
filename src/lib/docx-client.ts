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

function parseInline(text: string): TextRun[] {
  const runs: TextRun[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) runs.push(new TextRun({ text: text.slice(last, m.index) }));
    const tok = m[0];
    if (tok.startsWith('**')) runs.push(new TextRun({ text: tok.slice(2, -2).replace(/`/g, ''), bold: true }));
    else if (tok.startsWith('`')) runs.push(new TextRun({ text: tok.slice(1, -1), font: 'Courier New' }));
    else runs.push(new TextRun({ text: tok.slice(1, -1).replace(/`/g, ''), italics: true }));
    last = regex.lastIndex;
  }
  if (last < text.length) runs.push(new TextRun({ text: text.slice(last) }));
  return runs.length ? runs : [new TextRun({ text })];
}

export async function compileMarkdownToDocxBlob(markdown: string): Promise<Blob> {
  const lines = markdown.split(/\r?\n/);
  const children: Array<Paragraph | Table> = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const rows = tableLines
        .filter((l) => !/^\|\s*(?::?-{2,}:?\s*\|)+$/.test(l.trim()))
        .map((l) =>
          l
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => c.trim())
        );

      if (rows.length > 0) {
        const cols = Math.max(...rows.map((r) => r.length));
        const normalized = rows.map((r) => {
          const copy = [...r];
          while (copy.length < cols) copy.push('');
          return copy;
        });

        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: normalized.map(
              (row, rIdx) =>
                new TableRow({
                  tableHeader: rIdx === 0,
                  children: row.map(
                    (cell) =>
                      new TableCell({
                        shading: rIdx === 0 ? { type: ShadingType.CLEAR, fill: 'F1F5F9' } : undefined,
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
                              : parseInline(cell),
                            spacing: { before: 60, after: 60 },
                          }),
                        ],
                      })
                  ),
                })
            ),
          })
        );
        children.push(new Paragraph({ text: '', spacing: { after: 120 } }));
      }
      continue;
    }

    const hm = line.match(/^(#{1,4})\s+(.*)$/);
    if (hm) {
      const lvl = [HeadingLevel.TITLE, HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3][hm[1].length - 1];
      children.push(
        new Paragraph({
          text: hm[2].replace(/\*\*/g, ''),
          heading: lvl,
          spacing: { before: 200, after: 90 },
        })
      );
      i++;
      continue;
    }

    if (line.startsWith('- ')) {
      children.push(
        new Paragraph({
          children: parseInline(line.slice(2)),
          bullet: { level: 0 },
          spacing: { after: 60 },
        })
      );
      i++;
      continue;
    }

    children.push(
      new Paragraph({
        children: parseInline(line),
        spacing: { after: 110 },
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

  return Packer.toBlob(doc);
}
