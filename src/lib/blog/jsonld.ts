import { BLOG_NAME, absoluteUrl, mediaUrl } from "./config";
import { VIDEO_PROVIDERS, youtubeId } from "./embeds";
import type { BlogAuthor, BlogPost, BlogPostSummary, PMNode } from "./types";

const ORG_REF = { "@id": absoluteUrl("/#organization") };

export function personLd(a: BlogAuthor) {
  const sameAs = [a.linkedinUrl, a.xUrl, a.websiteUrl].filter(Boolean);
  return {
    "@type": "Person",
    "@id": absoluteUrl(`/blog/author/${a.slug}#person`),
    name: a.name,
    url: absoluteUrl(`/blog/author/${a.slug}`),
    ...(a.jobTitle ? { jobTitle: a.jobTitle } : {}),
    ...(a.bio ? { description: a.bio } : {}),
    ...(a.avatar ? { image: a.avatar.url } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    worksFor: ORG_REF,
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

/** A marketing page and its place in the site. */
export function webPageLd({ path, title, description }: { path: string; title: string; description: string }) {
  return {
    "@type": "WebPage",
    "@id": absoluteUrl(`${path}#webpage`),
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#software") },
  };
}

export function postUrl(slug: string) {
  return absoluteUrl(`/blog/${slug}`);
}

export function blogPostingLd(post: BlogPost) {
  const url = postUrl(post.slug);
  const image = post.ogImage ?? post.cover;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title.slice(0, 110),
    description: post.seoDescription || post.excerpt,
    ...(image
      ? {
          image: {
            "@type": "ImageObject",
            url: image.url,
            ...(image.width ? { width: image.width } : {}),
            ...(image.height ? { height: image.height } : {}),
          },
        }
      : {}),
    datePublished: post.publishedAt,
    dateModified: post.contentUpdatedAt ?? post.publishedAt,
    author: post.authors.map((a) => ({ "@id": absoluteUrl(`/blog/author/${a.slug}#person`), "@type": "Person", name: a.name, url: absoluteUrl(`/blog/author/${a.slug}`) })),
    publisher: ORG_REF,
    isPartOf: { "@type": "Blog", "@id": absoluteUrl("/blog#blog"), name: BLOG_NAME },
    wordCount: post.wordCount,
    timeRequired: `PT${post.readingMinutes}M`,
    inLanguage: "en",
    ...(post.category ? { articleSection: post.category.name } : {}),
    ...(post.tags.length ? { keywords: post.tags.map((t) => t.name).join(", ") } : {}),
  };
}

export function faqLd(faq: BlogPost["faq"]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** VideoObject for each uploaded video and each YouTube/Vimeo/Loom embed in the body. */
export function videoLds(post: BlogPost) {
  const out: Array<Record<string, unknown>> = [];
  const walk = (n: PMNode) => {
    const a = n.attrs ?? {};
    if (n.type === "blogVideo" && typeof a.src === "string") {
      out.push({
        "@type": "VideoObject",
        name: (a.title as string) || post.title,
        description: (a.caption as string) || post.excerpt,
        contentUrl: mediaUrl(a.src),
        thumbnailUrl: a.poster ? mediaUrl(a.poster as string) : (post.cover?.url ?? undefined),
        uploadDate: post.publishedAt,
      });
    }
    if (n.type === "embed" && VIDEO_PROVIDERS.has(String(a.provider))) {
      const yt = a.provider === "youtube" ? youtubeId(String(a.url)) : null;
      out.push({
        "@type": "VideoObject",
        name: (a.title as string) || post.title,
        description: (a.caption as string) || post.excerpt,
        embedUrl: String(a.url),
        thumbnailUrl: yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : (post.cover?.url ?? undefined),
        uploadDate: post.publishedAt,
      });
    }
    n.content?.forEach(walk);
  };
  walk(post.contentJson);
  // Google requires a thumbnail; skip videos without one rather than emit invalid markup.
  return out.filter((v) => v.thumbnailUrl);
}

export function itemListLd(posts: BlogPostSummary[]) {
  return {
    "@type": "ItemList",
    itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: postUrl(p.slug), name: p.title })),
  };
}
