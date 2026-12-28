import { ImageResponse } from "next/og";

/**
 * Generated 1200×630 social card: /og?title=…&kicker=…
 * Used by pages (and blog posts) that have no image of their own.
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "OpenPlan AI").slice(0, 140);
  const kicker = (searchParams.get("kicker") || "OpenPlan AI").slice(0, 40);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          color: "#fff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          borderLeft: "12px solid #2F5BFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#7C9BFF" }}>{kicker}</div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 68, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.55)" }}>
          <span>openplanai.com</span>
          <span>The AI ops platform for hardware teams</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800" },
    },
  );
}
