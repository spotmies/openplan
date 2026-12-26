import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/blog/config";
import { breadcrumbLd } from "@/lib/blog/jsonld";
import { Crumb, CtaLink, FRAME, PAD } from "./kit";

interface Props {
  path: string;
  /** Page name in breadcrumbs, on the page and in structured data. */
  name: string;
  section?: string;
  title: string;
  description: string;
  lede: string;
  /** Under the hero copy, e.g. a product screen. */
  figure?: ReactNode;
  children: ReactNode;
}

/** Chrome, hero and structured data (WebPage + breadcrumbs) shared by the product, comparison and audience pages. */
export default function PageShell({ path, name, section, title, description, lede, figure, children }: Props) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-brand-ink">
      <JsonLd
        data={[
          {
            "@type": "WebPage",
            "@id": absoluteUrl(`${path}#webpage`),
            url: absoluteUrl(path),
            name: title,
            description,
            isPartOf: { "@id": absoluteUrl("/#website") },
            about: { "@id": absoluteUrl("/#software") },
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name, path },
          ]),
        ]}
      />
      <Navigation />
      <main className="flex-1">
        <section className="relative bg-white">
          <div className={`${FRAME} border-black/[0.08]`}>
            <div className={`${PAD} pb-[clamp(56px,7vw,96px)] pt-[clamp(112px,11vw,156px)]`}>
              <Crumb trail={section ? [section, name] : [name]} />
              <h1 className="mt-8 max-w-[18ch] text-balance text-[clamp(2.4rem,5.4vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.045em]">{title}</h1>
              <p className="m-0 mt-7 max-w-[62ch] text-pretty text-[17px] leading-[1.6] text-neutral-600 sm:text-[19px]">{lede}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <CtaLink href="/waitlist" solid>
                  Join the waitlist
                </CtaLink>
                <CtaLink href="/contact">Talk to us</CtaLink>
              </div>
              {figure}
            </div>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}
