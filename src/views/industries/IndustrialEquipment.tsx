"use client";

import IndustryPage, { type IndustryConfig } from "./IndustryPage";

const config: IndustryConfig = {
  crumb: "Industrial equipment",
  badge: "For IEC 61508 programs",
  title: ["Industrial machines,", "traced to the shop floor."],
  lede: "Mechanical, controls and software teams plan against one machine, with every part, supplier and safety check traced from design to line.",
  figure: { key: "industrial", title: "Press cell on a conveyor" },
  challenges: {
    title: ["Long-lived machines.", "Short lead times."],
    lede: "Industrial equipment ships in low volumes, runs for decades and changes per customer. These are the seams OpenPlan keeps closed.",
    items: [
      { title: "Configure to order", description: "Every customer gets a variant of the same machine.", stat: "100+", statLabel: "Variants" },
      { title: "Machine safety", description: "IEC 61508, ISO 13849 and CE marking on every build.", stat: "SIL 3", statLabel: "Safety level" },
      { title: "Long-lead parts", description: "Castings, drives and controllers with months of lead time.", stat: "20 wk", statLabel: "Lead times" },
      { title: "Field service", description: "Spares and retrofits for machines already installed.", stat: "20 yr", statLabel: "Service life" },
    ],
  },
  capabilities: {
    title: ["One plan for", "the whole machine."],
    lede: "Mechanics, controls, software and service on one dependency-aware plan.",
    items: [
      { title: "Controls & PLCs", description: "Drives, I/O and PLC code versioned with the machine.", figure: "Cabinet", caption: "Controls" },
      { title: "Connected equipment", description: "Sensors, telemetry and remote diagnostics.", figure: "Router", caption: "IIoT" },
      { title: "Machine safety", description: "Risk assessments, interlocks and safety functions.", figure: "Padlock", caption: "Safety" },
      { title: "Variant BOMs", description: "Configure-to-order structures from one base design.", figure: "Exploded", caption: "Variants" },
    ],
  },
  programs: {
    title: ["Machine programs,", "run end to end."],
    lede: "Example programs, and what OpenPlan keeps connected in each.",
    items: [
      { title: "Smart factory cell", description: "Coordinate robotics, conveyors and vision inspection for an automated assembly cell.", metrics: [{ value: "BOM", label: "One structure per cell" }, { value: "Dates", label: "Tied to dependencies" }] },
      { title: "Packaging machinery", description: "Run each machine configuration as its own project, with parts shared from one catalog.", metrics: [{ value: "Parts", label: "Shared from one catalog" }, { value: "ECO", label: "One process for all" }] },
      { title: "Heavy equipment retrofit", description: "Plan controls upgrades across an installed fleet with safety requirements traced to each change.", metrics: [{ value: "Specs", label: "Safety requirements traced" }, { value: "Audit", label: "Trail for every change" }] },
    ],
  },
  cta: {
    title: ["Put the whole machine", "on one plan."],
    lede: "Bring your BOMs, suppliers and safety files together. We will walk you through it with your own program.",
  },
};

export default function IndustrialEquipment() {
  return <IndustryPage c={config} />;
}
