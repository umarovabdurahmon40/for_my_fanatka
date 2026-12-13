import { Link, useLocation } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { MusicPlayer } from "./MusicPlayer";
const chapters = [
  { to: "/", name: "A little something", number: "01" },
  { to: "/memories", name: "Where it all began", number: "02" },
  { to: "/note", name: "A note for you", number: "03" },
] as const;
export function LetterShell({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (location) => location.pathname });
  const current = chapters.findIndex((chapter) => chapter.to === path);
  return (
    <MotionConfig reducedMotion="user">
      <div className="letter-shell">
        <header className="letter-header">
          <Link to="/" className="wordmark">
            A LITTLE SOMETHING<span className="wordmark-dot">.</span>
          </Link>
          <span className="header-caption">A LETTER, JUST FOR YOU</span>
        </header>
        <main>{children}</main>
        <footer className="letter-footer">
          <span className="footer-caption">MADE WITH THOUGHT, JUST FOR YOU.</span>
          <nav aria-label="Letter chapters" className="chapter-nav">
            {chapters.map((chapter, i) => (
              <Link
                key={chapter.to}
                to={chapter.to}
                aria-label={chapter.name}
                aria-current={current === i ? "page" : undefined}
                className={`chapter-link ${current === i ? "chapter-active" : ""}`}
              >
                <span>{chapter.number}</span>
                <i />
              </Link>
            ))}
            <span className="page-count">{String(current + 1).padStart(2, "0")} / 03</span>
          </nav>
          <span className="footer-end">A LITTLE MORE MEANING.</span>
        </footer>
        <MusicPlayer />
      </div>
    </MotionConfig>
  );
}
