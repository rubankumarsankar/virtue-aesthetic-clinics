import { Fragment } from "react";

/**
 * Renders text as one span per word (class .hx-w, with --i = its position) so headings can be
 * revealed word by word. Rendered on the server; the words read and display normally without JS.
 * `start` continues the numbering when a heading is split across several <Words>.
 */
export default function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word, i) => (
      <Fragment key={`${word}-${i}`}>
        {i > 0 && " "}
        <span className="hx-w" style={{ "--i": start + i }}>
          {word}
        </span>
      </Fragment>
    ));
}
