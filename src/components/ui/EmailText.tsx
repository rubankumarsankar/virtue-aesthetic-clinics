/** An email address that, when it has to wrap, wraps before the @ (`name` / `@domain`) rather than mid-word. */
export default function EmailText({ value }: { value: string }) {
  const at = value.lastIndexOf("@");
  if (at <= 0) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
}
