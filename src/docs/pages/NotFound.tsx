import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PageShell } from "../components/PageShell";

const link = { color: "var(--accent-deep)" };

export function NotFound() {
  return (
    <PageShell title="Page not found" lead="There is nothing at this address. The link may be old or mistyped.">
      {/* The host answers 200 for every path, so tell search engines to skip this one. */}
      <Helmet>
        <title>Page not found | Own The Canvas</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p>
        <Link to="/" style={link}>Go to the homepage</Link> or <Link to="/#components-heading" style={link}>see the collection</Link>.
      </p>
    </PageShell>
  );
}
