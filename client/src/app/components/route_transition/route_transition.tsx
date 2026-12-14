import { useEffect, useEffectEvent, useState, type CSSProperties } from "react";
import { getGrid } from "@/app/utils/get_grid";
import { getDelay, getDistance } from "@/app/utils/get_delay";

import "./route_transition.css";

// No pause: the transition starts on click
const START_MS = 0;

// Extra delay for each cell of distance, in whichever direction `order` runs.
const STEP_MS = 35;

// Maximum degree of rotation
const MAX_ROT_DEG = 135;

// Animation duration. Will also change the value from the css file.
const CELL_MS = 275;

export type TransitionState = "idle" | "covering" | "covered" | "revealing";

type RouteTransitionProps = {
  state: TransitionState;
  onCovered: VoidFunction;
  onRevealed: VoidFunction;
};

export default function RouteTransition({
  state,
  onCovered,
  onRevealed,
}: RouteTransitionProps) {
  const [grid] = useState(getGrid);
  const { cols, rows } = grid;
  const order = state === "revealing" ? "center-first" : "edges-first";
  const finish = useEffectEvent(() =>
    state === "covering" ? onCovered() : onRevealed(),
  );

  useEffect(() => {
    // Lock scrolling while the animation is running
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (state === "covered") return;
    const id = setTimeout(
      finish,
      getDelay(grid, 0, START_MS, STEP_MS) + CELL_MS,
    );
    return () => clearTimeout(id);
  }, [state, grid]);

  return (
    <div
      id="routeTransition"
      aria-hidden="true"
      className={state}
      style={
        {
          "--cols": cols,
          "--rows": rows,
          "--cell-ms": `${CELL_MS}ms`,
        } as CSSProperties
      }
    >
      {Array.from({ length: cols * rows }, (_, index) => (
        <div
          key={index}
          className="cell"
          style={
            {
              animationDelay: `${getDelay(grid, index, START_MS, STEP_MS, order)}ms`,
              "--rot": `${getDistance(grid, index).closeness * MAX_ROT_DEG}deg`,
            } as CSSProperties
          }
        ></div>
      ))}
    </div>
  );
}
