/**
 * Internal notes are sometimes written in [square brackets] (e.g. "[Confirm device]").
 * They must never reach the public site, so any bracketed text is removed before rendering.
 */
export function stripNotes(text: string): string {
  return text
    .replace(/\s*\[[^\]]*\]/g, "")
    .replace(/\s+([.,;:)])/g, "$1")
    .replace(/\.{2,}/g, ".")
    .replace(/ {2,}/g, " ")
    .trim();
}

export function Tbc({ text }: { text: string }) {
  return <>{stripNotes(text)}</>;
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
