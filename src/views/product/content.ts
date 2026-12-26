import type { FeatureContent } from "./FeaturePage";

/*
 * Copy for the product pages. Every capability here was checked against the app (open-plan-ai and
 * open-plan-ai-backend) in December 2026. Before adding one, check that it ships: no planned features,
 * customer numbers or results without a source.
 */

const POST = {
  bom: "/blog/a-bom-is-not-a-spreadsheet-structuring-bills-of-materials-for-revisions",
  eco: "/blog/why-engineering-change-orders-break-hardware-programs",
  traceability: "/blog/from-requirements-to-test-evidence-making-traceability-work-in-a-hardware-progra",
};

const RELATED = {
  bom: { title: "BOM management", text: "Multi-level BOMs with approvals, revision history and cost.", href: "/features/bom-management", linkLabel: "See BOM management" },
  eco: { title: "Engineering changes", text: "ECOs with affected parts, approval steps and a change notice on release.", href: "/features/engineering-changes", linkLabel: "See engineering changes" },
  req: { title: "Requirements traceability", text: "Requirements linked to parts, tests and open changes.", href: "/features/requirements-traceability", linkLabel: "See requirements traceability" },
};

export const BOM_CONTENT: FeatureContent = {
  path: "/features/bom-management",
  name: "BOM management",
  metaTitle: "BOM management software for hardware teams | OpenPlan AI",
  description: "Build multi-level BOMs, approve parts, keep every revision and link components to requirements. Import from Excel, CSV, Word or PDF.",
  title: "BOM management for hardware teams",
  lede: "OpenPlan AI keeps your bill of materials as a structured, multi-level tree instead of a spreadsheet. Every part carries its suppliers, price, lead time, approval status and revision history, and links to the requirements it meets.",
  screen: { key: "bom", caption: "OpenPlan workspace, sample data" },
  problem: {
    title: ["Spreadsheet BOMs", "drift."],
    lede: "A spreadsheet works for the first prototype. It gets risky once several people edit it and the design starts to change.",
    items: [
      { title: "Nobody knows which copy is current", text: "Files are saved, emailed and renamed. The version purchasing orders from may not be the one engineering last changed." },
      { title: "Changes overwrite history", text: "When a cell is edited, the old value is gone. You can't show what changed, when, or why." },
      { title: "Parts lose their reason", text: "A row lists a component but not the requirement behind it, so nobody is sure what breaks if it is swapped." },
    ],
  },
  capabilities: {
    title: ["One BOM the whole", "team can trust."],
    lede: "Engineering, purchasing and program management work from the same structure.",
    items: [
      { title: "Multi-level structure", text: "Nest assemblies, subassemblies and parts as deep as you need, with quantity, unit and reference designators at each position." },
      { title: "Full part records", text: "Part number, manufacturer, MPN, distributor, category, notes, documents and your own custom fields." },
      { title: "Revisions that are never overwritten", text: "Each change adds a revision with its author, date and a note on what changed, including price and lead time." },
      { title: "Part and assembly approvals", text: "Send one part or a whole branch for review. Each item is a draft, pending, approved or rejected." },
      { title: "Cost and lead time", text: "Record supplier prices and lead times, see the total, and hide prices from members who shouldn't see them." },
      { title: "Shared parts catalog", text: "Parts belong to your organization, so one part can be used in several projects, and you can look up where." },
    ],
  },
  steps: {
    title: ["From a spreadsheet", "to a working BOM."],
    lede: "You don't have to start from an empty screen.",
    items: [
      { title: "Import what you have", text: "Upload an Excel, CSV, Word, PDF or text file. The assistant reads the parts and proposes a structure." },
      { title: "Review before it saves", text: "Check the proposed rows, correct them, then commit. Nothing enters your BOM until you accept it." },
      { title: "Link and approve", text: "Connect parts to requirements and send them to your approvers." },
      { title: "Change with control", text: "Raise an engineering change when a released part needs to change, so the reason and approval stay with it." },
      { title: "Share it", text: "Export a CSV, or link a Google Sheet to push and pull changes with a preview first." },
    ],
  },
  questions: [
    { q: "What is BOM management software?", a: "It is a system that stores a product's bill of materials as a structured record instead of a file. It keeps the hierarchy of assemblies and parts, tracks each part's revisions and approval, and shows everyone the same current version." },
    { q: "Can I import my existing BOM from Excel?", a: "Yes. OpenPlan AI accepts Excel, CSV, Word, PDF and text files. It reads the parts, suggests how they fit together, and lets you review and correct the result before anything is saved." },
    { q: "Can I hide prices from some team members?", a: "Yes. A project admin can turn off BOM cost for individual members. They still see parts, suppliers and lead times, but not prices or totals." },
    { q: "Does OpenPlan AI replace our PLM or ERP?", a: "Not necessarily. Many small teams use it in place of spreadsheets. If you already run a PLM or ERP, OpenPlan AI can sit alongside it for day-to-day planning, changes and traceability. It does not issue purchase orders or run material requirements planning." },
  ],
  related: [RELATED.eco, RELATED.req, { title: "A BOM is not a spreadsheet", text: "Why flat spreadsheets fail as designs change, and how to structure a BOM for revisions.", href: POST.bom, linkLabel: "Read the article" }],
  cta: { title: ["Bring your BOM.", "We'll set it up with you."], lede: "Join the waitlist, or book a walkthrough using your own parts list." },
};

export const ECO_CONTENT: FeatureContent = {
  path: "/features/engineering-changes",
  name: "Engineering changes",
  metaTitle: "Engineering change order (ECO) software | OpenPlan AI",
  description: "Raise, review and release engineering change orders with affected parts, dispositions, effectivity and approval steps recorded in one place.",
  title: "Engineering change orders, under control",
  lede: "OpenPlan AI takes an engineering change order (ECO) from draft to release in one place. Each change lists the parts and requirements it affects, what happens to existing stock, when it takes effect and who has to approve it.",
  screen: { key: "eco", caption: "OpenPlan workspace, sample data" },
  problem: {
    title: ["The change is easy.", "The knock-on effects aren't."],
    lede: "Most change problems come from something nobody listed before the change was approved.",
    items: [
      { title: "Approvals live in email", text: "Sign-offs are spread across threads. It takes digging to prove who approved what, and when." },
      { title: "Affected parts are missed", text: "A change is made to one component and a parent assembly, test or requirement is left behind." },
      { title: "Effectivity is unclear", text: "The change is approved, but nobody wrote down which date, serial number or lot it applies from." },
    ],
  },
  capabilities: {
    title: ["Everything a reviewer", "needs to decide."],
    lede: "The full picture sits in the change itself, so approvers don't have to go looking.",
    items: [
      { title: "Affected parts from your BOM", text: "Pick parts straight from the BOM. OpenPlan shows the assemblies above each one, its old and new revision, and the level of impact." },
      { title: "Disposition for existing stock", text: "Decide for each part: use as is, rework, scrap, return to the supplier, or use up and then change." },
      { title: "Effectivity", text: "State whether the change applies from a date, a serial number or a lot." },
      { title: "Before and after", text: "List what changes line by line, such as material, dimension or rating, with the old and new value side by side." },
      { title: "Approval steps", text: "Set who approves and in what order. A rejected change goes back for rework, and a change can be put on hold." },
      { title: "Cost and schedule impact", text: "Record the change in unit cost, any one-time cost, the effect on schedule and whether recertification is needed." },
    ],
  },
  steps: {
    title: ["Draft to closed,", "one clear path."],
    lede: "Every ECO follows the same stages, so its status always means the same thing.",
    items: [
      { title: "Draft", text: "Describe the change, its type, reason, priority and class, and list the affected parts, modules and requirements." },
      { title: "In review", text: "Approvers decide one after another. Rejecting sends the change back to its originator." },
      { title: "Approved", text: "The last approval marks the change ready to release." },
      { title: "Released", text: "Releasing creates an engineering change notice (ECN) with its own number, which you can download as a PDF." },
      { title: "Verified", text: "Confirm that the change was put in place as intended." },
      { title: "Closed", text: "The record stays, with its decisions and history." },
    ],
  },
  questions: [
    { q: "What is an engineering change order?", a: "An engineering change order (ECO) is the record used to propose, review and approve a change to a product's design, parts or process. It says what is changing, why, what it affects, when it takes effect and who approved it." },
    { q: "What is the difference between an ECR, an ECO and an ECN?", a: "An engineering change request (ECR) asks for a change. An engineering change order (ECO) defines the change and carries its approvals. An engineering change notice (ECN) tells everyone that the approved change has been released. In OpenPlan AI, an ECO can refer to the request it came from, and the ECN is created when the ECO is released." },
    { q: "Can a failed test start an engineering change?", a: "Yes. A change can be linked to the failed test that caused it, so the reason for the change is on record." },
    { q: "Can we export our change history?", a: "Yes. You can export a summary or a detailed CSV of your ECOs, and download each released change notice as a PDF." },
  ],
  related: [RELATED.bom, RELATED.req, { title: "Why ECOs break hardware programs", text: "A practical checklist for reviewing a change before you approve it.", href: POST.eco, linkLabel: "Read the article" }],
  cta: { title: ["Stop chasing", "sign-offs."], lede: "Join the waitlist, or walk through one of your own recent changes with us." },
};

export const TRACEABILITY_CONTENT: FeatureContent = {
  path: "/features/requirements-traceability",
  name: "Requirements traceability",
  metaTitle: "Requirements traceability for hardware | OpenPlan AI",
  description: "Link requirements to parts, tests and engineering changes, and see which are untested, unimplemented or affected by an open change.",
  title: "Requirements traceability for hardware",
  lede: "OpenPlan AI links each requirement to where it came from, the parts that meet it and the tests that prove it. When a link is missing or a change is open, the requirement is flagged.",
  screen: { key: "requirements", caption: "OpenPlan workspace, sample data" },
  problem: {
    title: ["A requirement in a document", "can't tell you it failed."],
    lede: "Requirements often sit in one file, the BOM in another and test results in a third. Nothing connects them.",
    items: [
      { title: "Gaps show up late", text: "You find out that a requirement was never tested when a customer or auditor asks for the evidence." },
      { title: "Test results go stale", text: "The design moves on, but the result still points at the old version and still says pass." },
      { title: "Nobody can judge impact", text: "Without links, the honest answer to 'what does this change affect?' is a guess." },
    ],
  },
  capabilities: {
    title: ["Follow any requirement", "end to end."],
    lede: "From the original need down to the test that proves it.",
    items: [
      { title: "Five levels", text: "Break stakeholder needs down into stakeholder, system, subsystem and component requirements." },
      { title: "Clear, testable wording", text: "Write with EARS sentence patterns, and record target values, tolerances, units and acceptance criteria." },
      { title: "Links to parts", text: "Allocate requirements to items in the BOM, with the reason for each link." },
      { title: "Tests and results", text: "Attach test cases by method (test, analysis, inspection or demonstration) and record each pass, fail or waiver." },
      { title: "Gap flags", text: "See requirements with no source, no approved part or no passing verification." },
      { title: "Change awareness", text: "A requirement is marked suspect while an engineering change that affects it is still open." },
    ],
  },
  steps: {
    title: ["From a document", "to linked evidence."],
    lede: "Start with the requirements you already have.",
    items: [
      { title: "Import", text: "Upload requirements from a spreadsheet, Word document or PDF, and review what the assistant found before saving." },
      { title: "Organize", text: "Group requirements, set their level, owner and priority, and link each one to its parent." },
      { title: "Allocate", text: "Link requirements to the parts that fulfil them." },
      { title: "Verify", text: "Add test cases, record results against a build, and send the requirement through your verification steps." },
      { title: "Keep it current", text: "Watch the gap flags as parts and changes move, and export the list as a CSV when someone asks for it." },
    ],
  },
  questions: [
    { q: "What is requirements traceability?", a: "It is the ability to follow a requirement in both directions: back to the need it came from, and forward to the design, parts and tests that satisfy it. It shows that every requirement has been met, and what a change will affect." },
    { q: "Is this a requirements traceability matrix?", a: "It gives you the same information. Instead of a separate matrix kept by hand, the links live on the requirements, parts and tests themselves, so gaps show as the work changes." },
    { q: "Does OpenPlan AI make us compliant with ISO 13485, ISO 26262 or 21 CFR Part 820?", a: "No tool can do that on its own. OpenPlan AI helps you keep the links and records those standards ask for. It is not a validated quality management system, and your quality process and regulatory team remain responsible for compliance." },
    { q: "Can requirements be approved?", a: "Yes. You can send a requirement to named approvers, and their decisions are recorded with it." },
  ],
  related: [RELATED.bom, RELATED.eco, { title: "Making traceability work", text: "Testable requirements, verification links and revision-aware results.", href: POST.traceability, linkLabel: "Read the article" }],
  cta: { title: ["Know what's covered.", "And what isn't."], lede: "Join the waitlist, or bring a set of your requirements to a walkthrough." },
};
