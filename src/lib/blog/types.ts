/**
 * Public blog API shapes. Mirrors open-plan-ai-backend/src/modules/blog/blog.types.ts (camelCase JSON).
 */

export interface BlogMedia {
  id: string;
  kind: "image" | "video";
  fileRef: string;
  /** Absolute, publicly cacheable URL. */
  url: string;
  mime: string;
  width: number | null;
  height: number | null;
  alt: string;
  caption: string | null;
}

export interface BlogAuthor {
  id: string;
  slug: string;
  name: string;
  jobTitle: string | null;
  bio: string | null;
  avatar: BlogMedia | null;
  linkedinUrl: string | null;
  xUrl: string | null;
  websiteUrl: string | null;
  postCount?: number;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  sortOrder: number;
  postCount?: number;
}

export interface BlogTag {
  id: string;
  slug: string;
  name: string;
  postCount?: number;
}

export interface PMMark {
  type: string;
  attrs?: Record<string, unknown>;
}

/** A ProseMirror (Tiptap) node, already sanitized by the backend's allowlist. */
export interface PMNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: PMNode[];
  marks?: PMMark[];
  text?: string;
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  excerpt: string;
  cover: BlogMedia | null;
  coverAlt: string | null;
  category: BlogCategory | null;
  authors: BlogAuthor[];
  tags: BlogTag[];
  readingMinutes: number;
  wordCount: number;
  featured: boolean;
  publishedAt: string | null;
  contentUpdatedAt: string | null;
  updatedAt: string;
}

export interface BlogPost extends BlogPostSummary {
  contentJson: PMNode;
  toc: Array<{ id: string; text: string; level: number }>;
  keyTakeaways: string[];
  faq: Array<{ question: string; answer: string }>;
  seoTitle: string | null;
  seoDescription: string | null;
  ogImage: BlogMedia | null;
  canonicalUrl: string | null;
  noindex: boolean;
}

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PostList {
  data: BlogPostSummary[];
  meta: PageMeta;
}

export interface BlogSitemap {
  posts: Array<{ slug: string; updatedAt: string; publishedAt: string; noindex: boolean }>;
  categories: Array<{ slug: string; updatedAt: string }>;
  tags: Array<{ slug: string; updatedAt: string }>;
  authors: Array<{ slug: string; updatedAt: string }>;
}
