import PageShell from "@/components/page/PageShell";
import ProductScreen, { type ProductScreenKey } from "@/components/page/ProductScreen";
import { Band, BandHead, ClosingCta, NoteGrid, QuestionList } from "@/components/page/kit";

type Note = { title: string; text: string };

export interface FeatureContent {
  path: string;
  /** Short name, for breadcrumbs. */
  name: string;
  metaTitle: string;
  description: string;
  title: string;
  /** Answers "what is this" in the first two sentences. */
  lede: string;
  screen: { key: ProductScreenKey; caption: string };
  problem: { title: [string, string]; lede: string; items: Note[] };
  capabilities: { title: [string, string]; lede: string; items: Note[] };
  steps: { title: [string, string]; lede: string; items: Note[] };
  questions: { q: string; a: string }[];
  related: { title: string; text: string; href: string; linkLabel: string }[];
  cta: { title: [string, string]; lede: string };
}

export default function FeaturePage({ c }: { c: FeatureContent }) {
  return (
    <PageShell
      path={c.path}
      name={c.name}
      section="Product"
      title={c.title}
      description={c.description}
      lede={c.lede}
      figure={<ProductScreen screen={c.screen.key} caption={c.screen.caption} />}
    >
      <Band dark>
        <BandHead dark trail={[c.name, "The problem"]} title={c.problem.title} lede={c.problem.lede} />
        <NoteGrid dark items={c.problem.items} />
      </Band>
      <Band>
        <BandHead trail={[c.name, "What you can do"]} title={c.capabilities.title} lede={c.capabilities.lede} />
        <NoteGrid items={c.capabilities.items} />
      </Band>
      <Band dark>
        <BandHead dark trail={[c.name, "How it works"]} title={c.steps.title} lede={c.steps.lede} />
        <NoteGrid dark numbered items={c.steps.items} />
      </Band>
      <Band>
        <BandHead trail={[c.name, "Questions"]} title={["Questions,", "answered."]} />
        <QuestionList items={c.questions} />
      </Band>
      <Band>
        <BandHead trail={[c.name, "Related"]} title={["Keep", "reading."]} />
        <NoteGrid items={c.related} />
      </Band>
      <ClosingCta trail={[c.name, "Get started"]} title={c.cta.title} lede={c.cta.lede} />
    </PageShell>
  );
}
