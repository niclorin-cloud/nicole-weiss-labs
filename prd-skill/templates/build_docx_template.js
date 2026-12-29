const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat,
} = require("docx");

const PAGE_WIDTH = 12240; // US Letter, DXA
const PAGE_HEIGHT = 15840;
const MARGIN = 1440; // 1 inch

function italicNote(text) {
  return new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun({ text, italics: true, color: "595959" })],
  });
}

function heading1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 360, after: 120 }, text });
}

function heading2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 120 }, text });
}

function checkboxItem(sizeSuffix) {
  const children = [new TextRun({ text: "" })];
  if (sizeSuffix) {
    children.push(new TextRun({ text: "  -  Size: ", italics: true, color: "808080" }));
    children.push(new TextRun({ text: "S   M   L   XL", italics: true, color: "808080" }));
  }
  return new Paragraph({
    numbering: { reference: "checklist", level: 0 },
    spacing: { after: 80 },
    children,
  });
}

function labelLine(label, value, opts) {
  return new Paragraph({
    spacing: { after: (opts && opts.after) || 120 },
    children: [
      new TextRun({ text: label + ": ", bold: true }),
      new TextRun({ text: value || "" }),
    ],
  });
}

function blankLine(label) {
  return new Paragraph({
    spacing: { after: 240 },
    children: [
      new TextRun({ text: label + ": ", bold: true }),
      new TextRun({ text: "_______________________________________________" }),
    ],
  });
}

function blankTable(headerCells, widths) {
  const cell = (text, i, header) => new TableCell({
    width: { size: widths[i], type: WidthType.DXA },
    shading: header ? { type: ShadingType.CLEAR, color: "auto", fill: "2F3B52" } : undefined,
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: header, color: header ? "FFFFFF" : "000000" })] })],
  });
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ tableHeader: true, children: headerCells.map((t, i) => cell(t, i, true)) }),
      ...[0, 1, 2].map(() => new TableRow({ children: widths.map((_, i) => cell("", i, false)) })),
    ],
  });
}

function riskTable() {
  const headerCells = ["Risk", "Risk Level", "Mitigating Action", "Contingent Action"];
  const colWidths = [3600, 1560, 2760, 2760]; // sums to 10680 (letter minus 1" margins = 12240-2880=9360... adjust)
  // Recompute to fit content width exactly: page width 12240 - margins 1440*2 = 9360
  const widths = [3200, 1400, 2380, 2380]; // sums to 9360

  function headerRow() {
    return new TableRow({
      tableHeader: true,
      children: headerCells.map((t, i) => new TableCell({
        width: { size: widths[i], type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: "2F3B52" },
        margins: { top: 100, bottom: 100, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, color: "FFFFFF" })] })],
      })),
    });
  }

  function emptyRow(riskLevelHint) {
    return new TableRow({
      children: widths.map((w, i) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        margins: { top: 100, bottom: 100, left: 120, right: 120 },
        children: [new Paragraph({
          children: [new TextRun({ text: i === 1 ? (riskLevelHint || "") : "", italics: i === 1, color: i === 1 ? "808080" : "000000" })],
        })],
      })),
    });
  }

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: widths,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
      left: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
      right: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
      insideVertical: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" },
    },
    rows: [
      headerRow(),
      emptyRow("LOW / MED / HIGH"),
      emptyRow(),
      emptyRow(),
    ],
  });
}

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "checklist",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "☐", // ☐
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 360, hanging: 360 } } },
          },
        ],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
          margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
        },
      },
      children: [
        new Paragraph({
          heading: HeadingLevel.TITLE,
          spacing: { after: 80 },
          children: [new TextRun({ text: "[Feature / Initiative Name]" })],
        }),
        italicNote("Replace the title above, then fill in each section below. Delete italic instructions as you go."),

        heading1("Objective"),
        italicNote("What are we building, and why: one or two lines."),

        heading1("Goal"),
        italicNote("What outcome does this create, and how does it tie back to the broader roadmap/vision?"),

        heading1("Features"),
        italicNote("What's being built, in plain language: not a task list, a description of the capability."),
        checkboxItem(true), checkboxItem(true), checkboxItem(true),

        heading1("Time Estimate"),
        labelLine("Status", "Draft (pending developer confirmation)"),
        italicNote("Update to “Confirmed by [name], [date]” once a developer has reviewed the sizes above: that's what makes this something the team can be held accountable to later, not just a guess."),
        labelLine("Legend", "S = 1-2 days   ·   M = 3-5 days   ·   L = 1-2 weeks   ·   XL = 2+ weeks (consider splitting into smaller features)"),
        labelLine("Basis", "No comparable builds yet, or the builds this is sized against (estimated vs actual)"),
        labelLine("Total estimate", "", { after: 240 }),

        heading1("New Communications"),
        italicNote("For every new state (blocked, cancelled, expired, renewed, failed): does a human need to know, and who sends it?"),
        blankTable(["New state", "Human told?", "Recipient", "Sender", "Why"], [2200, 1300, 1900, 1700, 2260]),

        heading1("Cross-Surface Impact"),
        italicNote("One row per surface on your project's surface map."),
        blankTable(["Surface", "Changes / Unchanged because / Unknown", "What changes", "Owner"], [2200, 2900, 2860, 1400]),

        heading1("Lifecycle and Collisions"),
        italicNote("Higher-risk work only: what each actor sees at each moment, and what every other flow does to the same object."),

        heading1("Dependencies"),
        italicNote("What has to be true, decided, or already built before this can start? Include open questions, not just confirmed facts."),

        labelLine("Release shape", ""),
        labelLine("Open questions and deferrals", ""),

        heading1("Documentation"),
        italicNote("Internal docs, decisions and tickets to link or update. Public pages go under Cross-Surface Impact."),

        heading1("Release Criteria"),

        heading2("Acceptance Criteria"),
        italicNote("The happy-path definition of done."),
        checkboxItem(), checkboxItem(),

        heading2("Non-Happy-Path / Risks"),
        italicNote("Every state a user could actually hit (error screens, timeouts, partial failures, wrong-account/wrong-mode cases) not just the happy path. Don't leave this table empty."),
        riskTable(),

        new Paragraph({ spacing: { before: 360, after: 120 }, border: { top: { style: BorderStyle.SINGLE, size: 6, color: "000000" } }, children: [] }),
        new Paragraph({
          spacing: { before: 120, after: 120 },
          children: [new TextRun({ text: "Sign-off", bold: true, size: 24 })],
        }),
        italicNote("Nothing downstream (tickets, build) starts until this is filled in."),
        blankLine("Approved by"),
        blankLine("Date"),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  require("fs").writeFileSync("PRD-Template.docx", buf);
  console.log("wrote PRD-Template.docx");
});
