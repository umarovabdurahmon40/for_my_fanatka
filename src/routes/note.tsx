import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Reveal, Star } from "../components/letter/Details";
import { content, pageHead } from "../data/content";
export const Route = createFileRoute("/note")({
  head: () => pageHead("A note for you", "Simply, thank you. A personal note of appreciation."),
  component: Note,
});
function Note() {
  const text = content.note;
  return (
    <section className="note-page page-enter">
      <article className="note-card">
        <Reveal>
          <p className="eyebrow">{text.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="note-heading">
            Simply,
            <br />
            <em>thank you.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="note-divider" />
        </Reveal>
        <div className="note-copy">
          {text.paragraphs.map((paragraph, i) => (
            <Reveal key={paragraph} delay={0.3 + i * 0.1}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.6}>
          <div className="signature">
            <p>{text.signature}</p>
            <span>{text.sender}</span>
          </div>
          <Star className="note-star" />
        </Reveal>
      </article>
      <Link to="/" className="restart-link">
        <ArrowLeft size={14} /> Back to the beginning
      </Link>
    </section>
  );
}
