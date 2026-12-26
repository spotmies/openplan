"use client";

import IndustryPage, { type IndustryConfig } from "./IndustryPage";

const config: IndustryConfig = {
  crumb: "Consumer electronics",
  badge: "For global hardware launches",
  title: ["Consumer devices,", "launched on time."],
  lede: "Keep industrial design, hardware, firmware and launch teams on one roadmap, across every product generation you ship.",
  figure: { key: "electronics", title: "Phone on an assembly jig" },
  challenges: {
    title: ["Short cycles.", "Global scale."],
    lede: "Consumer hardware ships on fixed dates to millions of people. These are the seams OpenPlan keeps closed.",
    items: [
      { title: "Rapid product cycles", description: "Managing multiple product generations simultaneously.", stat: "6–12", statLabel: "Month cycles" },
      { title: "Global supply chain", description: "Managing components from multiple continents.", stat: "50+", statLabel: "Countries" },
      { title: "Software integration", description: "Synchronizing firmware, OS and app development.", stat: "3", statLabel: "Layers" },
      { title: "Quality at scale", description: "Maintaining quality across millions of units.", stat: "100M+", statLabel: "Units" },
    ],
  },
  capabilities: {
    title: ["One roadmap,", "every product."],
    lede: "Plan the whole portfolio, keep hardware and software in step, and land every launch on its date.",
    items: [
      { title: "Multi-product portfolio", description: "Visualize the entire product roadmap with dependency tracking.", figure: "Turntable", caption: "Portfolio" },
      { title: "Hardware-software sync", description: "Synchronize firmware and hardware milestones.", figure: "Phone", caption: "Layers" },
      { title: "Global launch coordination", description: "Plan global product launches with marketing readiness.", figure: "Relay", caption: "Rollout" },
    ],
  },
  programs: {
    title: ["Product programs,", "run end to end."],
    lede: "Example programs, and what OpenPlan keeps connected in each.",
    items: [
      { title: "Smartphone platform", description: "Coordinate chipset, camera and operating system work against one launch date.", metrics: [{ value: "BOM", label: "Every revision kept" }, { value: "Dates", label: "Tied to dependencies" }] },
      { title: "Smart home ecosystem", description: "Develop speakers, displays and sensors side by side with the software platform they share.", metrics: [{ value: "Parts", label: "Across the product line" }, { value: "Specs", label: "Shared across products" }] },
      { title: "Wearable device platform", description: "Plan sensors, health algorithms and the companion app as one product.", metrics: [{ value: "Tests", label: "Linked to requirements" }, { value: "ECO", label: "Hardware and app teams" }] },
    ],
  },
  cta: {
    title: ["Your next launch,", "on one plan."],
    lede: "Bring your portfolio, firmware and launch plans together. We will walk you through it with your own products.",
  },
};

export default function ConsumerElectronics() {
  return <IndustryPage c={config} />;
}
