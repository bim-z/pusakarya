import { Link } from "react-router-dom";
import { apply, pick, themes, type theme } from "../theme";
import { useState } from "react";

const names: Record<theme, string> = {
  light: "Light",
  dark: "Dark",
  blue: "Blue",
  red: "Red",
  pink: "Pink",
  green: "Green"
};

export function Top() {
  const [now, setNow] = useState<theme>(() => pick());

  function swap(value: theme) {
    apply(value);
    setNow(value);
  }

  return (
    <header className="top">
      <div className="bar">
        <Link to="/" className="brand" viewTransition>
          pusakarya
        </Link>
      </div>
      <div className="themes" aria-label="Color theme">
        {themes.map((value) => (
          <button
            key={value}
            type="button"
            className={`swatch swatch-${value}${now === value ? " on" : ""}`}
            aria-label={names[value]}
            aria-pressed={now === value}
            title={names[value]}
            onClick={() => swap(value)}
          />
        ))}
      </div>
    </header>
  );
}
