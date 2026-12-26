import PageShell from "@/components/page/PageShell";
import { Band, BandHead, ClosingCta, NoteGrid, QuestionList } from "@/components/page/kit";

export const COMPARE = {
  path: "/compare/spreadsheets-and-plm",
  metaTitle: "Spreadsheets vs PLM for BOMs and changes | OpenPlan AI",
  description: "When a spreadsheet is enough, when you need a full PLM, and where OpenPlan AI fits for BOMs, engineering changes and requirements.",
};

const COLUMNS = ["Spreadsheets", "Traditional PLM", "OpenPlan AI"];
const ROWS: [string, string, string, string][] = [
  ["Getting started", "Immediate", "Usually a planned rollout with configuration and training", "Import existing files, then review and correct"],
  ["BOM structure", "Flat rows; levels kept by hand", "Multi-level", "Multi-level"],
  ["Revision history", "File copies and version names", "Built in", "Built in; revisions are never overwritten"],
  ["Engineering changes", "Email and a separate form", "Built in, often highly configurable", "Built in, from draft to change notice"],
  ["Requirements and tests", "Separate files", "Varies; may be a separate module or tool", "Linked to parts, tests and changes"],
  ["Tasks and milestones", "Separate file or tool", "Varies; often handled in another tool", "In the same workspace as the BOM"],
  ["CAD file vault", "No", "Common", "No; attach documents to parts instead"],
  ["Purchasing and MRP", "By hand", "Usually through an ERP connection", "No; records suppliers, prices and lead times"],
  ["Validated quality system", "No", "Available from some vendors", "No; keeps traceability and approval records"],
];

const FITS = [
  { title: "Stay with a spreadsheet", text: "You have one simple product, one or two people editing the BOM, and no formal change approvals yet. A clean spreadsheet is fine for now." },
  { title: "Choose OpenPlan AI", text: "Several people work on the BOM, changes need sign-off, and you want requirements, parts, tests and tasks connected without a long rollout." },
  { title: "Choose a full PLM", text: "You need CAD vaulting with check-in and check-out, deep ERP integration, or a validated quality system across many sites." },
];

const QUESTIONS = [
  { q: "Is a spreadsheet good enough for a BOM?", a: "For an early prototype with a small team, often yes. It starts to fail when more than one person edits it, when parts have revisions, or when you have to show who approved a change." },
  { q: "What does PLM software do?", a: "Product lifecycle management (PLM) software is the central record for a product's design data: CAD files, bills of materials, revisions and change orders. Larger manufacturers use it to control that data across teams, sites and suppliers." },
  { q: "Can OpenPlan AI work alongside our PLM?", a: "Yes. Teams can keep the PLM as the formal record and use OpenPlan AI for planning, day-to-day changes and traceability. Data moves between them through file import and export." },
  { q: "How do we move from spreadsheets to OpenPlan AI?", a: "Upload your BOM, requirements or change list as Excel, CSV, Word or PDF. OpenPlan AI proposes structured records, and you review and correct them before they are saved." },
];

export default function CompareSpreadsheetsPlm() {
  return (
    <PageShell
      path={COMPARE.path}
      name="Spreadsheets and PLM"
      section="Compare"
      title="OpenPlan AI vs spreadsheets and PLM"
      description={COMPARE.description}
      lede="Spreadsheets are quick to start and hard to control. A traditional PLM gives control but takes time to roll out. OpenPlan AI sits between them: structured BOMs, engineering changes and requirements, set up from the files you already have."
    >
      <Band>
        <BandHead
          trail={["Compare", "Side by side"]}
          title={["Side", "by side."]}
          lede="PLM products differ, so the middle column describes what is typical. Check the details with any vendor you are considering."
        />
        <div className="mt-[clamp(36px,4vw,56px)] overflow-x-auto border-y border-black/[0.1]" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full min-w-[760px] border-collapse text-left text-[15px] leading-[1.5]">
            <caption className="sr-only">Spreadsheets, traditional PLM and OpenPlan AI compared by task</caption>
            <thead>
              <tr className="border-b border-black/[0.1]">
                <th scope="col" className="w-[22%] py-4 pr-6 font-mono text-[12px] font-normal uppercase tracking-[0.1em] text-neutral-500">
                  Task
                </th>
                {COLUMNS.map((c, i) => (
                  <th key={c} scope="col" className={`w-[26%] px-5 py-4 text-[16px] font-medium ${i === 2 ? "bg-brand/[0.05] text-brand" : ""}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([task, ...cells]) => (
                <tr key={task} className="border-b border-black/[0.08] align-top last:border-b-0">
                  <th scope="row" className="py-4 pr-6 font-medium">
                    {task}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={COLUMNS[i]} className={`px-5 py-4 ${i === 2 ? "bg-brand/[0.05] text-brand-ink" : "text-neutral-600"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>
      <Band dark>
        <BandHead dark trail={["Compare", "Which one fits"]} title={["Which one", "fits you?"]} lede="The right answer depends on how many people touch the data and how much control you need." />
        <NoteGrid dark items={FITS} />
      </Band>
      <Band>
        <BandHead trail={["Compare", "Questions"]} title={["Questions,", "answered."]} />
        <QuestionList items={QUESTIONS} />
      </Band>
      <Band>
        <BandHead trail={["Compare", "Product"]} title={["See how", "it works."]} />
        <NoteGrid
          items={[
            { title: "BOM management", text: "Multi-level BOMs with approvals, revision history and cost.", href: "/features/bom-management", linkLabel: "See BOM management" },
            { title: "Engineering changes", text: "ECOs with affected parts, approval steps and a change notice on release.", href: "/features/engineering-changes", linkLabel: "See engineering changes" },
            { title: "Requirements traceability", text: "Requirements linked to parts, tests and open changes.", href: "/features/requirements-traceability", linkLabel: "See requirements traceability" },
          ]}
        />
      </Band>
      <ClosingCta trail={["Compare", "Get started"]} title={["Try it with", "your own files."]} lede="Join the waitlist, or bring a spreadsheet to a walkthrough and see it as a structured BOM." />
    </PageShell>
  );
}
