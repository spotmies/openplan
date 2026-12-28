"use client";

import IndustryPage, { type IndustryConfig } from "./IndustryPage";

const config: IndustryConfig = {
  crumb: "Automotive",
  badge: "For ISO 26262 programs",
  title: ["Vehicle programs,", "engineered as one system."],
  lede: "Powertrain, body, infotainment and ADAS teams plan against one vehicle, with safety and supplier work traced to every ECU.",
  figure: { key: "automotive", title: "EV platform on stands" },
  challenges: {
    title: ["Thousands of parts.", "One vehicle."],
    lede: "Modern vehicles are networks of systems built by hundreds of teams. These are the seams OpenPlan keeps closed.",
    items: [
      { title: "Multi-system integration", description: "Coordinating powertrain, chassis, body and electronics.", stat: "100+", statLabel: "ECUs" },
      { title: "Safety & compliance", description: "ISO 26262 functional safety and ISO 21434 cybersecurity.", stat: "ASIL-D", statLabel: "Safety level" },
      { title: "Supply chain", description: "Managing thousands of components from hundreds of suppliers.", stat: "1000+", statLabel: "Components" },
      { title: "Electrification", description: "Balancing ICE, hybrid and EV development.", stat: "3", statLabel: "Powertrains" },
    ],
  },
  capabilities: {
    title: ["System-level", "planning."],
    lede: "Every domain of the vehicle on one dependency-aware plan, from cell to cloud.",
    items: [
      { title: "Electrification", description: "Battery systems, powertrain and charging infrastructure.", figure: "Plug", caption: "Charge" },
      { title: "Connectivity", description: "V2X communication, telematics and cloud integration.", figure: "Router", caption: "V2X" },
      { title: "Safety systems", description: "Functional safety, cybersecurity and crash avoidance.", figure: "Vault", caption: "Safety" },
      { title: "Performance", description: "Engine control, transmission and vehicle dynamics.", figure: "Cabinet", caption: "ECUs" },
    ],
  },
  programs: {
    title: ["Vehicle programs,", "run end to end."],
    lede: "Example programs, and what OpenPlan keeps connected in each.",
    items: [
      { title: "Electric vehicle platform", description: "Coordinate battery systems, powertrain and charging infrastructure on one dependency-aware plan.", metrics: [{ value: "BOM", label: "Across every system" }, { value: "Dates", label: "Tied to dependencies" }] },
      { title: "Autonomous vehicle system", description: "Develop perception, decision-making and vehicle control against a shared set of requirements.", metrics: [{ value: "Specs", label: "Shared across teams" }, { value: "Tests", label: "Linked to requirements" }] },
      { title: "Connected vehicle platform", description: "Plan telematics, infotainment and V2X work together, with cybersecurity requirements in view.", metrics: [{ value: "ECO", label: "Impact seen before approval" }, { value: "Audit", label: "Trail for every change" }] },
    ],
  },
  cta: {
    title: ["Put the whole vehicle", "on one plan."],
    lede: "Bring your ECUs, suppliers and safety cases together. We will walk you through it with your own program.",
  },
};

export default function Automotive() {
  return <IndustryPage c={config} />;
}
