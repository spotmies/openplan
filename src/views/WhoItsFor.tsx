import PageShell from "@/components/page/PageShell";
import { Band, BandHead, ClosingCta, NoteGrid } from "@/components/page/kit";

export const WHO = {
  path: "/who-its-for",
  metaTitle: "Who OpenPlan AI is for: hardware teams by role",
  description: "How program managers, engineers, QA and purchasing teams use OpenPlan AI to keep BOMs, engineering changes and requirements in one place.",
};

const ROLES = [
  { title: "Program and project managers", text: "See milestones, tasks, open issues and engineering changes for a build in one workspace, instead of collecting status from each team.", href: "/features/engineering-changes", linkLabel: "Track engineering changes" },
  { title: "Mechanical and electrical engineers", text: "Own your parts and assemblies, keep every revision, and raise a change with the affected parts already listed.", href: "/features/bom-management", linkLabel: "Manage the BOM" },
  { title: "Firmware and software engineers", text: "Know when a hardware change needs a firmware update, because the change says so before it is approved.", href: "/features/engineering-changes", linkLabel: "See change impact" },
  { title: "Quality and test engineers", text: "Link test cases to requirements, record results, and see what is still untested before a review.", href: "/features/requirements-traceability", linkLabel: "Trace requirements" },
  { title: "Purchasing and supply chain", text: "Work from the approved BOM with suppliers, prices and lead times on each part.", href: "/features/bom-management", linkLabel: "See part records" },
  { title: "Founders and engineering leads", text: "Move off spreadsheets early, with a record of what was decided and who approved it.", href: "/compare/spreadsheets-and-plm", linkLabel: "Compare your options" },
];

const INDUSTRIES = [
  { title: "Medical devices", text: "Design inputs, tests and changes kept linked for teams working to 21 CFR Part 820.", href: "/industries/medtech", linkLabel: "OpenPlan for medtech" },
  { title: "Drones and UAVs", text: "Airframe, avionics, firmware and payload on one plan.", href: "/industries/drone", linkLabel: "OpenPlan for drones" },
  { title: "Automotive", text: "Systems, suppliers and safety work traced across a vehicle program.", href: "/industries/automotive", linkLabel: "OpenPlan for automotive" },
  { title: "Consumer electronics", text: "Hardware, firmware and launch dates kept in step.", href: "/industries/consumer-electronics", linkLabel: "OpenPlan for electronics" },
  { title: "Industrial equipment", text: "Long-lived machines with parts and changes on record.", href: "/industries/industrial-equipment", linkLabel: "OpenPlan for equipment" },
];

const NOT_FOR = [
  { title: "You need a CAD vault", text: "OpenPlan AI stores documents against parts. It does not manage CAD files with check-in and check-out." },
  { title: "You need purchasing or MRP", text: "It records suppliers, prices and lead times, but does not issue purchase orders or plan materials." },
  { title: "You need a validated QMS", text: "It keeps approvals and traceability records. It does not replace a validated quality management system." },
];

export default function WhoItsFor() {
  return (
    <PageShell
      path={WHO.path}
      name="Who it's for"
      title="Built for the teams that ship hardware"
      description={WHO.description}
      lede="OpenPlan AI is for teams that design, build and change physical products. It keeps the BOM, engineering changes, requirements and plan in one place, so each role works from the same facts. We are onboarding teams in groups from our waitlist."
    >
      <Band dark>
        <BandHead dark trail={["Who it's for", "By role"]} title={["What each role", "gets from it."]} lede="Different jobs, the same record." />
        <NoteGrid dark items={ROLES} />
      </Band>
      <Band>
        <BandHead trail={["Who it's for", "By industry"]} title={["Where teams", "use it."]} lede="Any team that builds physical products can use OpenPlan AI. These pages go into detail." />
        <NoteGrid items={INDUSTRIES} />
      </Band>
      <Band dark>
        <BandHead dark trail={["Who it's for", "Not a fit"]} title={["When it's", "not the right tool."]} lede="We would rather tell you now." />
        <NoteGrid dark items={NOT_FOR} />
      </Band>
      <ClosingCta trail={["Who it's for", "Get started"]} title={["See it with", "your own product."]} lede="Join the waitlist and we'll email you when it's your turn, or book a walkthrough now." />
    </PageShell>
  );
}
