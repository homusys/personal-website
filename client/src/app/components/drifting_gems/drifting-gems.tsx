import { type CSSProperties } from "react";
import "./drifting-gems.css";

// Built once per page load so re-renders don't move the gems
const GEMS = Array.from({ length: 30 }, () => ({
  left: Math.random() * 100,
  size: 4 + Math.random() * 6,
  dur: 45 + Math.random() * 30,
  // Negative so each gem starts mid-journey; spans the longest dur so they spread over the whole screen
  delay: -Math.random() * 75,
}));

export default function DriftingGems() {
  return (
    <div id="driftingGems">
      {GEMS.map((g, i) => (
        <span
          aria-hidden="true"
          className="gem"
          key={`gem-${i}`}
          style={
            {
              "--left": g.left + "%",
              "--size": g.size + "px",
              "--dur": g.dur + "s",
              "--delay": g.delay + "s",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
