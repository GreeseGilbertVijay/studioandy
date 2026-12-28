/** Splits a heading into words so each one can sharpen into view in turn.
    `accent` sets the last n words in the serif italic. */
export default function Words({ text, accent = 0 }: { text: string; accent?: number }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={i}>
      <span className={i >= words.length - accent ? "w serif" : "w"} style={{ "--i": i } as React.CSSProperties}>{w}</span>
      {i < words.length - 1 && " "}
    </span>
  ));
}
