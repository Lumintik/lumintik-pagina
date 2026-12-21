"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type Props = {
  title: string;
  description: string;
  group: string;
  href: string;
  videoSrc: string;
  posterSrc?: string;
  cta: string;
};

/** A card over its poster image; the video plays behind the text while the pointer is on it. */
export function ServiceTile({ title, description, group, href, videoSrc, posterSrc, cta }: Props) {
  const [hover, setHover] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const enter = () => {
    setHover(true);
    video.current?.play().catch(() => {});
  };
  const leave = () => {
    setHover(false);
    video.current?.pause();
  };

  return (
    <Link
      href={href}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      className="group relative flex h-full min-h-[260px] md:min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl bg-slate-950 p-6 md:p-8 text-white"
    >
      {/* The poster is always there; the video fades in over it while hovered */}
      {posterSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={posterSrc} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <video
        ref={video}
        src={videoSrc}
        poster={posterSrc}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hover ? "opacity-100" : "opacity-0"}`}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/35" />

      <span className="relative flex items-start justify-between gap-4">
        <span className="text-xs font-medium text-white/80">{group}</span>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-300 group-hover:bg-white group-hover:text-slate-900"
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
      <span className="relative">
        <span className="block text-2xl md:text-3xl font-semibold leading-tight text-white">
          {title}
        </span>
        <span className="mt-3 block text-base leading-relaxed text-white/85">
          {description}
        </span>
      </span>
    </Link>
  );
}
