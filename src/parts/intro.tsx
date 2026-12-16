import { useEffect, useMemo, useState } from "react";

type props = {
  done: () => void;
};

const line = "Poems, written slowly.";

export function Intro({ done }: props) {
  const words = useMemo(() => line.split(" "), []);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      done();
      return;
    }
    const total = 900 + words.length * 140 + 1200;
    const timer = window.setTimeout(() => setHide(true), total);
    return () => window.clearTimeout(timer);
  }, [done, words.length]);

  useEffect(() => {
    function skip() {
      setHide(true);
    }
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  function end() {
    if (hide) done();
  }

  return (
    <div
      className={`intro${hide ? " hide" : ""}`}
      onClick={() => setHide(true)}
      onAnimationEnd={end}
      role="button"
      tabIndex={0}
      aria-label="Skip intro"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setHide(true);
      }}
    >
      <div className="intro-inner">
        <p className="intro-mark">pusakarya</p>
        <p className="intro-line" aria-label={line}>
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="intro-word"
              style={{ animationDelay: `${500 + i * 140}ms` }}
            >
              {word}
            </span>
          ))}
        </p>
        <p className="intro-hint">click or press any key</p>
      </div>
    </div>
  );
}
