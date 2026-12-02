/** Name of the spam-trap field. People never see it; bots that fill every input do. */
export const HONEYPOT_FIELD = "website";

/** Off-screen input that real visitors (and screen readers) skip; submissions that fill it are dropped. */
export default function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
