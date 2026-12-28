import { ViewTransition, type ReactNode } from "react";
import Motion from "./Motion";
import Footer from "./Footer";

/** Wraps every page so moving between pages is animated. The motion itself is in globals.css. */
export default function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="page">
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </div>
    </ViewTransition>
  );
}
