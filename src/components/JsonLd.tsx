/**
 * Emits schema.org JSON-LD. `<` is escaped so content (post titles, FAQ answers) can never close the script tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  const graph = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger -- serialized JSON, escaped below
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
