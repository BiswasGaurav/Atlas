/** Turns "_word_" into <em>word</em>. */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(_[^_]+_)/g).map((part, i) =>
        part.startsWith("_") && part.endsWith("_") ? <em key={i}>{part.slice(1, -1)}</em> : part
      )}
    </>
  );
}
