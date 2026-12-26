"use client";

import IndustryPage, { type IndustryConfig } from "./IndustryPage";

const config: IndustryConfig = {
  crumb: "Drones",
  badge: "For FAA Part 107 programs",
  title: ["Drone development,", "from airframe to airspace."],
  lede: "Coordinate airframe, avionics, firmware and payload teams in one plan, and carry every flight test back to the requirement it proves.",
  figure: { key: "drone", title: "Quadcopter on a test stand" },
  challenges: {
    title: ["Four domains.", "One aircraft."],
    lede: "A drone only flies when mechanics, electronics, firmware and regulation land together. These are the seams OpenPlan keeps closed.",
    items: [
      { title: "Hardware, software and firmware integration", description: "Synchronizing mechanical, electrical and software development cycles.", stat: "4", statLabel: "Domains" },
      { title: "Regulatory compliance", description: "Navigating FAA, EASA and country-specific regulations.", stat: "50+", statLabel: "Regulators" },
      { title: "Rapid technology evolution", description: "Adapting to new sensor technologies and AI capabilities.", stat: "2x", statLabel: "Tech refresh" },
    ],
  },
  capabilities: {
    title: ["Built for", "flight programs."],
    lede: "Plan the aircraft, the campaign and the airspace in one workspace, with every decision traceable.",
    items: [
      { title: "Multi-domain planning", description: "Airframe, avionics, firmware and payload on one dependency-aware timeline.", figure: "Exploded", caption: "Layers" },
      { title: "Flight test management", description: "Plan and track flight test campaigns, sortie by sortie.", figure: "Slow", caption: "Campaign" },
      { title: "Telemetry & analytics", description: "Connect flight data to development so every anomaly lands on a task.", figure: "Plot", caption: "Flight data" },
      { title: "BVLOS operations", description: "Manage beyond-visual-line-of-sight waivers, links and readiness.", figure: "Dish", caption: "Link" },
    ],
  },
  programs: {
    title: ["Drone programs,", "run end to end."],
    lede: "Example programs, and what OpenPlan keeps connected in each.",
    items: [
      { title: "Commercial delivery drone", description: "Plan airframe optimization and flight control software against the same parts, requirements and dates.", metrics: [{ value: "BOM", label: "One structure per airframe" }, { value: "Tests", label: "Linked to requirements" }] },
      { title: "Agricultural monitoring UAV", description: "Develop a multispectral imaging payload alongside the autonomous flight software that depends on it.", metrics: [{ value: "Specs", label: "Payload and aircraft together" }, { value: "ECO", label: "Reviewed by both teams" }] },
      { title: "Search & rescue drone", description: "Keep a ruggedized platform, thermal imaging and onboard detection on one plan as the design changes.", metrics: [{ value: "Parts", label: "Suppliers and lead times" }, { value: "Audit", label: "Trail for every change" }] },
    ],
  },
  cta: {
    title: ["Ready for", "your next flight?"],
    lede: "Bring your airframe, firmware and test campaigns into one plan. We will walk you through it with your own program.",
  },
};

export default function Drone() {
  return <IndustryPage c={config} />;
}
