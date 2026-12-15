/** Embed URL helpers. The backend already restricted `url` to these providers (blog.content.ts EMBED_HOSTS). */

export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.pathname.startsWith("/embed/") || u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
    return u.searchParams.get("v");
  } catch {
    return null;
  }
}

/** An iframe src for providers that support one; null means "show a link card". */
export function embedSrc(provider: string, url: string): string | null {
  try {
    const u = new URL(url);
    const last = u.pathname.split("/").filter(Boolean).pop();
    switch (provider) {
      case "youtube": {
        const id = youtubeId(url);
        return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0` : null;
      }
      case "vimeo":
        return last && /^\d+$/.test(last) ? `https://player.vimeo.com/video/${last}?dnt=1` : null;
      case "loom":
        return last ? `https://www.loom.com/embed/${encodeURIComponent(last)}` : null;
      case "figma":
        return `https://www.figma.com/embed?embed_host=openplan&url=${encodeURIComponent(url)}`;
      case "codepen":
        return url.includes("/pen/") ? url.replace("/pen/", "/embed/") : null;
      case "googlemaps":
        return u.pathname.startsWith("/maps/embed") ? url : null;
      case "linkedin":
        return u.pathname.startsWith("/embed/") ? url : null;
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export const PROVIDER_LABEL: Record<string, string> = {
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  x: "X",
  linkedin: "LinkedIn",
  figma: "Figma",
  codepen: "CodePen",
  googlemaps: "Google Maps",
};

export const VIDEO_PROVIDERS = new Set(["youtube", "vimeo", "loom"]);
