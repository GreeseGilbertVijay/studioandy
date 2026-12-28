/** Huge pale line of text gliding behind the layout. Decoration only. */
export default function Ghost({ text }: { text: string }) {
  return <div className="ghost" aria-hidden="true"><div><span>{text}</span><span>{text}</span></div></div>;
}
