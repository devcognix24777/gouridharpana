import { asset, photo as findPhoto } from '@/lib/site';

/** Plain <img> that applies the base path and the known intrinsic size (avoids layout shift). */
export function Photo({
  src,
  alt,
  className = '',
  priority = false,
  sizes,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
}) {
  const known = findPhoto(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      width={known?.width}
      height={known?.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes}
      className={className}
      style={style}
    />
  );
}
