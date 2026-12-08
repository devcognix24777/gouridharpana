'use client';

import { useState } from 'react';
import { asset } from '@/lib/site';

function embedUrl(platform: string, url: string) {
  if (platform === 'instagram') {
    const m = url.match(/instagram\.com\/(reel|p|tv)\/([^/?#]+)/);
    return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : url;
  }
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=false`;
}

/** Click-to-load embed: nothing from Instagram/Facebook loads until the visitor presses play. */
export function VideoEmbed({
  title,
  platform,
  url,
  poster,
  posterAlt,
  playLabel,
  openLabel,
  aspect = 'portrait',
}: {
  title: string;
  platform: string;
  url: string;
  poster: string;
  posterAlt: string;
  playLabel: string;
  openLabel: string;
  aspect?: 'portrait' | 'landscape';
}) {
  const [loaded, setLoaded] = useState(false);
  const ratio = aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-video';
  return (
    <figure className="group">
      <div className={`relative ${ratio} overflow-hidden bg-maroon-deep`}>
        {loaded ? (
          <iframe
            src={embedUrl(platform, url)}
            title={title}
            className="absolute inset-0 h-full w-full border-0 bg-ivory"
            allow="encrypted-media; picture-in-picture; clipboard-write; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button type="button" onClick={() => setLoaded(true)} className="absolute inset-0 h-full w-full text-left" aria-label={`${playLabel}: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(poster)} alt={posterAlt} loading="lazy" className="h-full w-full object-cover opacity-85 transition-[transform,opacity] duration-[1.2s] ease-out group-hover:scale-[1.04] group-hover:opacity-100" />
            <span className="absolute inset-0 bg-gradient-to-t from-maroon-deep/80 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-4 left-4 flex items-center gap-3 text-ivory">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/80 transition-colors group-hover:bg-ivory group-hover:text-maroon">
                <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6z" fill="currentColor" /></svg>
              </span>
              <span className="text-[0.75rem] uppercase tracking-[0.2em]">{playLabel}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="font-display text-xl text-ink">{title}</span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="link-line shrink-0 text-[0.78rem] uppercase tracking-[0.14em] text-maroon">
          {openLabel} ↗
        </a>
      </figcaption>
    </figure>
  );
}
