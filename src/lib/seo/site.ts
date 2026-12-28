import { SITE_URL } from "@/lib/blog/config";
import { plans } from "@/lib/pricing";

/** The company, as search engines and AI answer engines should identify it. */
export const ORGANIZATION = {
  name: "OpenPlan AI",
  legalName: "OpenPlan AI Private Limited",
  alternateName: "OpenPlan",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  // Company profiles only. The blog now lives on this site, so the founder's Medium account is not listed.
  sameAs: ["https://www.linkedin.com/company/openplanai", "https://x.com/openplanai"],
  email: "support@openplanai.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No.74, MASS Complex, 15th Cross Road, 3rd Floor, J.P Nagar 3rd Phase, Sarakki Industrial Layout",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    postalCode: "560078",
    addressCountry: "IN",
  },
};

/** The name for search engines, titles and social cards. The logo and running copy may say OpenPlan. */
export const SITE_NAME = "OpenPlan AI";

export const SITE_DESCRIPTION =
  "OpenPlan AI is the operations platform for hardware teams: BOMs, engineering changes, requirements, projects and suppliers in one place, alongside your PLM. Built for medtech, drones, automotive, consumer electronics and industrial equipment.";

/** Under 160 characters, for meta descriptions. */
export const SITE_META_DESCRIPTION =
  "OpenPlan AI is the operations platform for hardware teams: BOMs, engineering changes, requirements and suppliers in one place, alongside your PLM.";

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    alternateName: ORGANIZATION.alternateName,
    url: ORGANIZATION.url,
    logo: { "@type": "ImageObject", url: ORGANIZATION.logo },
    sameAs: ORGANIZATION.sameAs,
    email: ORGANIZATION.email,
    address: ORGANIZATION.address,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer support", email: "support@openplanai.com" },
      { "@type": "ContactPoint", contactType: "sales", url: `${SITE_URL}/contact` },
    ],
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ORGANIZATION.alternateName,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** One offer per plan with a public price, as shown on the pricing page (which opens on yearly billing). */
function planOffers() {
  return Object.values(plans)
    .filter((p) => p.price.yearly.startsWith("$"))
    .map((p) => {
      const free = p.price.yearly === "$0";
      return {
        "@type": "Offer",
        name: p.name,
        price: p.price.yearly.slice(1),
        priceCurrency: "USD",
        description: free ? p.note.yearly : `Per project per month, billed yearly. ${p.price.monthly} billed monthly.`,
        url: `${SITE_URL}/pricing`,
      };
    });
}

export function softwareApplicationLd() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE_NAME,
    alternateName: ORGANIZATION.alternateName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: planOffers(),
  };
}
