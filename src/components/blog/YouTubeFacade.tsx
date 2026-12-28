"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-load YouTube: a thumbnail until the reader presses play, so the article page doesn't pay for
 * YouTube's ~1 MB player (and sets no YouTube cookies) unless the video is watched.
 */
export default function YouTubeFacade({ id, title, src }: { id: string; title: string; src: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 h-full w-full"
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- third-party thumbnail, fixed size */}
      <img
        src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-105">
        <Play className="ml-1 h-7 w-7 fill-white" aria-hidden />
      </span>
    </button>
  );
}
