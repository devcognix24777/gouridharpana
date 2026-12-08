/* Thin line motifs drawn in SVG: a kasavu (gold-border) rule, a kolam knot, a temple arch outline. */

export function KasavuRule({ className = '', tone = 'gold' }: { className?: string; tone?: 'gold' | 'light' }) {
  const stroke = tone === 'gold' ? 'var(--color-gold)' : 'rgba(250,246,236,0.55)';
  return (
    <div className={`relative h-3 w-full ${className}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 12">
        <line x1="0" y1="3" x2="100" y2="3" stroke={stroke} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="9" x2="100" y2="9" stroke={stroke} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={`kasavu-${tone}`} width="18" height="12" patternUnits="userSpaceOnUse">
            <path d="M9 4.2 L10.8 6 L9 7.8 L7.2 6 Z" fill="none" stroke={stroke} strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="12" fill={`url(#kasavu-${tone})`} />
      </svg>
    </div>
  );
}

export function KolamMark({ className = '', size = 40 }: { className?: string; size?: number }) {
  // A simple kolam: four dots enclosed by a continuous looping line.
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M20 4 C27 4 28 12 20 12 C12 12 13 4 20 4 Z" />
        <path d="M20 28 C27 28 28 36 20 36 C12 36 13 28 20 28 Z" />
        <path d="M4 20 C4 13 12 12 12 20 C12 28 4 27 4 20 Z" />
        <path d="M28 20 C28 13 36 12 36 20 C36 28 28 27 28 20 Z" />
        <path d="M12 12 L28 28 M28 12 L12 28" opacity="0.6" />
      </g>
      <g fill="currentColor">
        <circle cx="20" cy="8" r="1.1" />
        <circle cx="20" cy="32" r="1.1" />
        <circle cx="8" cy="20" r="1.1" />
        <circle cx="32" cy="20" r="1.1" />
        <circle cx="20" cy="20" r="1.3" />
      </g>
    </svg>
  );
}

export function TempleArch({ className = '' }: { className?: string }) {
  // Outline of a stepped Kerala temple gable, drawn as a single thin line.
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke">
        <path d="M10 118 L10 86 L40 86 L120 22 L200 86 L230 86 L230 118" />
        <path d="M26 86 L120 10 L214 86" />
        <path d="M60 118 L60 92 M180 118 L180 92" />
        <path d="M120 10 L120 2" />
        <circle cx="120" cy="2" r="1.5" />
        <path d="M90 118 L90 82 Q120 58 150 82 L150 118" />
      </g>
    </svg>
  );
}

export function SectionNumber({ n, label, className = '' }: { n: string; label: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="font-display text-lg italic text-gold-deep">{n}</span>
      <span className="h-px w-10 bg-gold" aria-hidden="true" />
      <span className="eyebrow">{label}</span>
    </div>
  );
}
