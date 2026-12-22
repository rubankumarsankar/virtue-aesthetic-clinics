"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  src: string;
  title: string;
  style?: CSSProperties;
};

/**
 * Google Maps embed that loads only when it is about to scroll into view.
 * Native `loading="lazy"` is not enough: on slow connections Chrome fetches lazy iframes thousands of
 * pixels early, which delayed the page's load event by ~10 s in a throttled test (slow 4G, 4x CPU).
 */
export default function LazyMap({ src, title, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ position: "absolute", inset: 0 }}>
      {show && (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, ...style }}
        />
      )}
    </div>
  );
}
