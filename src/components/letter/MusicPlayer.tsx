import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Music2, Pause } from "lucide-react";
import { media } from "../../data/media";

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const frame = useRef(0);
  const playingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const hydrated = useHydrated();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function fade(target: number, onEnd?: () => void) {
    cancelAnimationFrame(frame.current);
    const player = audio.current;
    if (!player) return;
    const start = player.volume;
    const began = performance.now();
    function tick(now: number) {
      if (!player) return;
      const progress = Math.max(0, Math.min((now - began) / 650, 1));
      player.volume = start + (target - start) * progress;
      if (progress < 1) frame.current = requestAnimationFrame(tick);
      else onEnd?.();
    }
    frame.current = requestAnimationFrame(tick);
  }
  async function toggle() {
    const player = audio.current;
    if (!player) return;
    setError(false);
    if (playingRef.current) {
      playingRef.current = false;
      setPlaying(false);
      fade(0, () => player.pause());
    } else {
      cancelAnimationFrame(frame.current);
      player.volume = 0;
      try {
        await player.play();
        playingRef.current = true;
        setPlaying(true);
        fade(0.35);
      } catch {
        setError(true);
      }
    }
  }
  return (
    <div className="music-control">
      <audio ref={audio} src={media.audio || undefined} loop preload="none" />
      {error && (
        <span className="music-error" role="status">
          Music couldn’t play. Please try again.
        </span>
      )}
      <button
        type="button"
        onClick={toggle}
        disabled={!hydrated || !media.audio}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        className="music-button"
      >
        {playing ? <Pause size={15} strokeWidth={1.4} /> : <Music2 size={15} strokeWidth={1.4} />}
        <span>{playing ? "Sound on" : "Sound off"}</span>
        {playing && (
          <span className="sound-waves" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
    </div>
  );
}
