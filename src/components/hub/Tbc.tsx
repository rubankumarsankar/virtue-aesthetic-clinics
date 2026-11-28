import { Fragment } from "react";

/**
 * Renders copy where clinic facts still awaiting verification are written in [square brackets].
 * Bracketed parts are highlighted so they are easy to spot and replace before launch.
 */
export function Tbc({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="hb-tbc">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** "Label: rest" → <b>Label:</b> rest (labels of up to four words); otherwise plain text. */
export function LabelledLine({ text }: { text: string }) {
  const m = text.match(/^([^:]{1,40}):\s(.*)$/);
  if (!m || m[1].split(" ").length > 4) return <Tbc text={text} />;
  return (
    <>
      <b>{m[1]}:</b> <Tbc text={m[2]} />
    </>
  );
}
