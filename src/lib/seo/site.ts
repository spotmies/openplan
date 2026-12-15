import { SITE_URL } from "@/lib/blog/config";

/** The company, as search engines and AI answer engines should identify it. */
export const ORGANIZATION = {
  name: "OpenPlan AI",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  sameAs: ["https://www.linkedin.com/company/openplanai", "https://x.com/openplanai", "https://medium.com/@sekharatece"],
};

export const SITE_NAME = "OpenPlan";

export const SITE_DESCRIPTION =
  "OpenPlan is the AI operations platform for hardware teams: BOMs, engineering changes, requirements, projects and suppliers in one place, alongside your PLM. Built for medtech, drones, automotive, consumer electronics and industrial equipment.";

/** Under 160 characters, for meta descriptions. */
export const SITE_META_DESCRIPTION =
  "OpenPlan is the AI operations platform for hardware teams: BOMs, engineering changes, requirements and suppliers in one place, alongside your PLM.";

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: { "@type": "ImageObject", url: ORGANIZATION.logo },
    sameAs: ORGANIZATION.sameAs,
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function softwareApplicationLd() {
  return {
    "@type": "SoftwareApplication",
    name: "OpenPlan",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free plan available" },
  };
}
