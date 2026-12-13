import { createFileRoute } from "@tanstack/react-router";
import { Botanical, Continue, Divider, Reveal, Star } from "../components/letter/Details";
import { content, pageHead } from "../data/content";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Just a little something for you",
      "A small, heartfelt reminder of how special you are.",
    ),
  component: Introduction,
});
function Introduction() {
  const text = content.introduction;
  return (
    <section className="intro-page page-enter">
      <div className="intro-card">
        <span className="card-corner corner-tl" />
        <span className="card-corner corner-tr" />
        <span className="card-corner corner-bl" />
        <span className="card-corner corner-br" />
        <Botanical />
        <Reveal>
          <p className="eyebrow">{text.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h1 className="intro-heading">
            Just a little
            <br />
            <em>something</em>
            <br />
            for you.
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <Divider />
        </Reveal>
        <Reveal delay={0.35}>
          <p className="intro-opening">
            {text.opening}
            <br />
            <span>{text.emphasis}</span>
          </p>
          <p className="intro-message">{text.message}</p>
        </Reveal>
        <Reveal delay={0.48}>
          <Continue to="/memories" />
        </Reveal>
        <Reveal delay={0.6}>
          <p className="intro-footnote">{text.footnote}</p>
        </Reveal>
      </div>
      <div className="under-card">
        <Star />
        <span>A SMALL GESTURE. A SINCERE FEELING.</span>
      </div>
    </section>
  );
}
