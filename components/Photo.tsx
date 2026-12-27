import { PHOTOS, src, srcSet, type PhotoKey } from "@/lib/photos";

export function Photo({ k, sizes = "100vw", className = "", pos, eager, decorative }: { k: PhotoKey; sizes?: string; className?: string; pos?: string; eager?: boolean; decorative?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src(k, 1200)} srcSet={srcSet(k)} sizes={sizes} alt={decorative ? "" : PHOTOS[k].alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      className={`h-full w-full object-cover ${className}`} style={pos ? { objectPosition: pos } : undefined} />
  );
}
