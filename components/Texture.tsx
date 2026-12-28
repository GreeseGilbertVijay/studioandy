/** Moving backdrop for a section: slowly drifting shades under a soft matte grain.
    Goes first inside a section that has the "textured" class. Styles are in globals.css. */
export default function Texture({ light }: { light?: boolean }) {
  return <span className={light ? "tex light" : "tex"} aria-hidden="true"><i /><i /></span>;
}
