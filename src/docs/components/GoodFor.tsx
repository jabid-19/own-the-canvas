import goodFor from "../goodFor.json";
import { InlineCode } from "./CodeBlock";

const CSS = `
.good-for { list-style: none; max-width: 760px; }
.good-for li {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 4px 28px;
  padding: 14px 0;
  border-bottom: 1px dashed var(--border-mid);
}
.good-for li:first-child { padding-top: 0; }
.good-for li:last-child { border-bottom: none; }
.good-for strong {
  font-family: var(--font-display);
  font-size: 17px;
  line-height: 1.4;
  color: var(--text-1);
}
.good-for span { font-size: 15.5px; line-height: 1.6; color: var(--text-2); }
@media (max-width: 640px) { .good-for li { grid-template-columns: 1fr; } }
`;

/** Where a component fits, from goodFor.json (also read by scripts/gen-ai-docs.mjs). */
export function GoodFor({ name }: { name: keyof typeof goodFor }) {
  return (
    <section className="page-section" aria-labelledby="good-for-h">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="page-h2" id="good-for-h">Good for</h2>
      <ul className="good-for">
        {goodFor[name].map(({ where, why }) => (
          <li key={where}>
            <strong>{where}</strong>
            {/* odd parts were between backticks */}
            <span>{why.split("`").map((t, i) => (i % 2 ? <InlineCode key={i}>{t}</InlineCode> : t))}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
