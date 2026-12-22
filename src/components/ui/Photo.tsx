"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Use for above-the-fold images (LCP): loads immediately and is shown without a fade. */
  eager?: boolean;
  objectPosition?: string;
};

type FadeState = "shown" | "loading" | "loaded";

/**
 * Fills its `.img` parent (position:relative + overflow:hidden). The photo is visible as soon as the browser
 * has it, even before the page's JavaScript runs. If it is still downloading when the page hydrates, it is
 * hidden (the parent's tinted background shows through) and fades in once loaded.
 * Eager (hero) images skip the fade so Largest Contentful Paint isn't delayed.
 */
export default function Photo({ src, alt, sizes, eager, objectPosition = "center" }: PhotoProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [fade, setFade] = useState<FadeState>("shown");

  // Runs before the first paint after hydration, so an image that is already loaded never flickers.
  useLayoutEffect(() => {
    if (!eager && ref.current && !ref.current.complete) setFade("loading");
  }, [eager, src]);

  const className = fade === "shown" ? undefined : `ph${fade === "loaded" ? " is-loaded" : ""}`;

  return (
    <Image
      ref={ref}
      src={src}
      alt={alt}
      fill
      quality={85}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={className}
      onLoad={eager ? undefined : () => setFade((f) => (f === "loading" ? "loaded" : f))}
      style={{ objectFit: "cover", objectPosition }}
    />
  );
}
