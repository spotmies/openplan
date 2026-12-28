import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, ArrowUpRight, Download, FileText, Info, Lightbulb, StickyNote } from "lucide-react";
import { SITE_URL, isOptimizableImage, mediaUrl } from "@/lib/blog/config";
import { PROVIDER_LABEL, embedSrc, youtubeId } from "@/lib/blog/embeds";
import type { PMMark, PMNode } from "@/lib/blog/types";
import YouTubeFacade from "./YouTubeFacade";
import "./blog-content.css";

/**
 * Renders a post body (Tiptap JSON, already sanitized by the backend) to semantic HTML on the server.
 * Unknown node types render nothing rather than raw data, so a newer editor never breaks an older site.
 */
export default function BlogContent({ doc }: { doc: PMNode }) {
  return <div className="blog-prose">{renderChildren(doc)}</div>;
}

function renderChildren(node: PMNode): ReactNode {
  return node.content?.map((child, i) => <Node key={i} node={child} />);
}

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

function alignStyle(node: PMNode) {
  const a = str(node.attrs?.textAlign);
  return a && a !== "left" ? { textAlign: a as "center" | "right" | "justify" } : undefined;
}

function Node({ node }: { node: PMNode }): ReactNode {
  const a = node.attrs ?? {};
  switch (node.type) {
    case "paragraph":
      return node.content?.length ? <p style={alignStyle(node)}>{renderChildren(node)}</p> : null;
    case "heading": {
      const level = Math.min(4, Math.max(2, num(a.level) ?? 2));
      const Tag = `h${level}` as "h2" | "h3" | "h4";
      const id = str(a.id) || undefined;
      return (
        <Tag id={id} style={alignStyle(node)}>
          {renderChildren(node)}
          {id && (
            <a href={`#${id}`} className="blog-anchor" aria-label="Link to this section">
              #
            </a>
          )}
        </Tag>
      );
    }
    case "bulletList":
      return <ul>{renderChildren(node)}</ul>;
    case "orderedList":
      return <ol start={num(a.start) ?? 1}>{renderChildren(node)}</ol>;
    case "listItem":
      return <li>{renderChildren(node)}</li>;
    case "taskList":
      return <ul className="blog-tasks">{renderChildren(node)}</ul>;
    case "taskItem":
      return (
        <li data-checked={a.checked === true}>
          <span className="blog-task-box" aria-hidden>
            {a.checked === true ? "✓" : ""}
          </span>
          <span className="sr-only">{a.checked === true ? "Done: " : "To do: "}</span>
          <div>{renderChildren(node)}</div>
        </li>
      );
    case "blockquote":
      return <blockquote>{renderChildren(node)}</blockquote>;
    case "codeBlock":
      return (
        <pre data-language={str(a.language) || undefined}>
          <code>{node.content?.map((t) => t.text ?? "").join("")}</code>
        </pre>
      );
    case "horizontalRule":
      return <hr />;
    case "hardBreak":
      return <br />;
    case "table":
      return (
        <div className="blog-table">
          <table>
            <tbody>{renderChildren(node)}</tbody>
          </table>
        </div>
      );
    case "tableRow":
      return <tr>{renderChildren(node)}</tr>;
    case "tableHeader":
    case "tableCell": {
      const Cell = node.type === "tableHeader" ? "th" : "td";
      const colSpan = num(a.colspan);
      const rowSpan = num(a.rowspan);
      return (
        <Cell colSpan={colSpan && colSpan > 1 ? colSpan : undefined} rowSpan={rowSpan && rowSpan > 1 ? rowSpan : undefined}>
          {renderChildren(node)}
        </Cell>
      );
    }
    case "text":
      return applyMarks(node.text ?? "", node.marks);
    case "blogImage":
      return <BlogImage attrs={a} />;
    case "blogVideo":
      return (
        <figure className="blog-figure">
          <video
            src={mediaUrl(str(a.src))}
            poster={a.poster ? mediaUrl(str(a.poster)) : undefined}
            controls
            playsInline
            preload="metadata"
            title={str(a.title) || undefined}
            className="w-full bg-black"
          />
          {str(a.caption) && <figcaption>{str(a.caption)}</figcaption>}
        </figure>
      );
    case "blogFile":
      return <FileCard attrs={a} />;
    case "embed":
      return <Embed attrs={a} />;
    case "callout":
      return <Callout variant={str(a.variant)}>{renderChildren(node)}</Callout>;
    case "ctaButton":
      return (
        <p className="blog-cta">
          <SmartLink href={str(a.href)} className="blog-cta-button">
            {str(a.label)}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </SmartLink>
        </p>
      );
    case "htmlEmbed":
      return (
        <figure className="blog-figure">
          {/* No allow-same-origin: the HTML runs in an opaque origin and cannot touch this page or its cookies. */}
          <iframe
            sandbox="allow-scripts allow-popups"
            srcDoc={str(a.html)}
            title={str(a.title) || "Embedded content"}
            loading="lazy"
            style={{ height: num(a.height) ?? 400 }}
            className="w-full border-0 bg-white"
          />
        </figure>
      );
    default:
      return null;
  }
}

function applyMarks(text: string, marks: PMMark[] | undefined): ReactNode {
  let out: ReactNode = text;
  for (const m of marks ?? []) {
    switch (m.type) {
      case "bold":
        out = <strong>{out}</strong>;
        break;
      case "italic":
        out = <em>{out}</em>;
        break;
      case "underline":
        out = <u>{out}</u>;
        break;
      case "strike":
        out = <s>{out}</s>;
        break;
      case "code":
        out = <code>{out}</code>;
        break;
      case "highlight":
        out = <mark>{out}</mark>;
        break;
      case "subscript":
        out = <sub>{out}</sub>;
        break;
      case "superscript":
        out = <sup>{out}</sup>;
        break;
      case "link":
        out = <SmartLink href={str(m.attrs?.href)}>{out}</SmartLink>;
        break;
    }
  }
  return out;
}

/** Internal links use next/link (prefetch, client navigation); external ones open in a new tab. */
function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const internal = href.startsWith("/") || href.startsWith("#") || href.startsWith(SITE_URL);
  if (internal) {
    const path = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : href;
    return (
      <Link href={path} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
      {children}
    </a>
  );
}

function BlogImage({ attrs }: { attrs: Record<string, unknown> }) {
  const src = mediaUrl(str(attrs.src));
  const alt = str(attrs.alt);
  const width = num(attrs.naturalWidth);
  const height = num(attrs.naturalHeight);
  const size = str(attrs.width) || "normal";
  const caption = str(attrs.caption);
  return (
    <figure className={`blog-figure blog-figure--${size}`}>
      {width && height ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={size === "full" ? "100vw" : "(min-width: 1024px) 900px, 100vw"}
          unoptimized={!isOptimizableImage(src)}
          className="h-auto w-full"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- unknown dimensions; next/image needs them
        <img src={src} alt={alt} loading="lazy" className="h-auto w-full" />
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A file to download. The API sends it as an attachment, so the link saves it rather than opening it. */
function FileCard({ attrs }: { attrs: Record<string, unknown> }) {
  const ref = str(attrs.src);
  if (!ref) return null;
  const stored = ref.slice(ref.lastIndexOf("/") + 1);
  const name = str(attrs.name) || stored;
  const type = stored.includes(".") ? stored.slice(stored.lastIndexOf(".") + 1).toUpperCase() : "";
  const details = [type, fileSize(num(attrs.sizeBytes))].filter(Boolean).join(" · ");
  return (
    <div className="blog-file">
      <span className="blog-file-icon" aria-hidden>
        <FileText className="h-5 w-5" />
      </span>
      <div className="blog-file-text">
        <p className="blog-file-name">{name}</p>
        {details && <p className="blog-file-details">{details}</p>}
      </div>
      <a href={mediaUrl(ref)} download={name} rel="nofollow" className="blog-file-button" aria-label={`Download ${name}`}>
        <Download className="h-4 w-4" aria-hidden />
        Download
      </a>
    </div>
  );
}

function fileSize(bytes: number | undefined): string {
  if (!bytes) return "";
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function Embed({ attrs }: { attrs: Record<string, unknown> }) {
  const url = str(attrs.url);
  const provider = str(attrs.provider);
  const title = str(attrs.title) || `${PROVIDER_LABEL[provider] ?? "Embedded"} content`;
  const caption = str(attrs.caption);
  const src = embedSrc(provider, url);
  const ytId = provider === "youtube" ? youtubeId(url) : null;

  return (
    <figure className="blog-figure">
      {src ? (
        <div className={`relative w-full overflow-hidden bg-black ${provider === "googlemaps" || provider === "linkedin" ? "aspect-[4/3]" : "aspect-video"}`}>
          {ytId ? (
            <YouTubeFacade id={ytId} title={title} src={src} />
          ) : (
            <iframe src={src} title={title} loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
          )}
        </div>
      ) : (
        <a href={url} target="_blank" rel="noopener noreferrer" className="blog-embed-card">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">{PROVIDER_LABEL[provider] ?? "Link"}</span>
          <span className="mt-1 block text-white">{str(attrs.title) || url}</span>
          <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-white/50" aria-hidden />
        </a>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

const CALLOUTS = {
  info: { icon: Info, label: "Info" },
  tip: { icon: Lightbulb, label: "Tip" },
  warning: { icon: AlertTriangle, label: "Warning" },
  note: { icon: StickyNote, label: "Note" },
} as const;

function Callout({ variant, children }: { variant: string; children: ReactNode }) {
  const key = (variant in CALLOUTS ? variant : "info") as keyof typeof CALLOUTS;
  const { icon: Icon, label } = CALLOUTS[key];
  return (
    <aside className={`blog-callout blog-callout--${key}`} aria-label={label}>
      <Icon className="mt-[0.3em] h-4 w-4 flex-none" aria-hidden />
      <div>{children}</div>
    </aside>
  );
}
