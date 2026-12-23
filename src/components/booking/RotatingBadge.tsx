import type { CSSProperties } from "react";
import BookTrigger from "./BookTrigger";
import { badge, badgeArrow, badgeRing } from "@/components/ui/canvas";

type Props = {
  /** Unique id for the SVG text path (one per page section). */
  id: string;
  style?: CSSProperties;
  /** Sand version for dark backgrounds. */
  light?: boolean;
  trackLocation?: string;
};

/** Circular "Book a consultation" badge with slowly rotating text; opens the booking modal. */
export default function RotatingBadge({ id, style, light, trackLocation = "badge" }: Props) {
  // The accessible name contains the visible ring text (WCAG 2.5.3 Label in Name).
  return (
    <BookTrigger aria-label="Book a consultation, Ambattur" className={badge(light)} style={style} trackLocation={trackLocation}>
      <svg className={badgeRing(light)} viewBox="0 0 124 124" aria-hidden="true">
        <defs>
          <path id={id} d="M62,62 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <text fontSize={11} fontWeight={600} letterSpacing={2.9} style={{ fontFamily: "var(--body)" }}>
          <textPath href={`#${id}`}>BOOK A CONSULTATION • AMBATTUR • </textPath>
        </text>
      </svg>
      <span className={badgeArrow(light)}>
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </span>
    </BookTrigger>
  );
}
