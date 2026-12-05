import { useState, type CSSProperties } from "react";
import "./curtains.css";

export default function Curtains() {
  const [{ cols, rows }] = useState(getGrid);

  return (
    <div
      id="curtains"
      style={{ "--cols": cols, "--rows": rows } as CSSProperties}
    >
      {Array.from({ length: cols * rows }, (_, index) => (
        <div
          key={index}
          className="curtain__cell hidden"
          style={{ animationDelay: `${index * 4}ms` }}
        ></div>
      )).reverse()}
    </div>
  );
}

function getGrid() {
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;
  const cellSize = width < 700 ? 60 : 100;

  return {
    cols: Math.floor(width / cellSize),
    rows: Math.floor(height / cellSize),
  };
}
