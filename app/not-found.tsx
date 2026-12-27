import Link from "next/link";
import { SiteHeader } from "./site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found page-width" id="main">
        <p className="eyebrow"><span className="eyebrow__dot" /> 404 · Page not found</p>
        <h1>Still<br /><em>unwritten.</em></h1>
        <p className="not-found__copy">
          The page you asked for isn’t here—or hasn’t been built yet. Head back to the main portfolio.
        </p>
        <Link className="button button--primary" href="/">
          Return home <span aria-hidden="true">↗</span>
        </Link>
      </main>
    </>
  );
}
