import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import "./intro_transition.css";

// How long the grid stays solid before the center cell starts clearing.
const START_MS = 1200;

// Extra delay for each cell of distance (delay is higher the farther it
// is from the center).
const STEP_MS = 95;

// Animation duration. Will also change the value from the css file.
const CELL_MS = 420;

const DROP_START_MS = 150;

const DROP_STEP_MS = 110;

// How long the name takes to fly from the centre to the navbar logo.
const FLY_MS = 550;

type IntroTransitionProps = {
  onDone: VoidFunction;
};

export default function IntroTransition({ onDone }: IntroTransitionProps) {
  const [{ cols, rows }] = useState(getGrid);
  const [ready, setReady] = useState(false);
  const wordRef = useRef<HTMLDivElement>(null);

  const total = getDelay(cols, rows, 0) + CELL_MS;
  const finish = useEffectEvent(() => onDone());

  useEffect(() => {
    // Lock scrolling while the animation is running
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fontsOrTimeout = Promise.race([document.fonts.ready, wait(1000)]);
    fontsOrTimeout.then(() =>
      requestAnimationFrame(() => {
        if (!cancelled) setReady(true);
      }),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    let anim: Animation | undefined;

    // Moves the centred name onto the navbar logo, then ends the intro.
    function flyToLogo() {
      const wordEl = wordRef.current;
      const logoEl = document.getElementById("navLogo");

      // Nothing to fly to (e.g. a page without a navbar): end straight away.
      if (!wordEl || !logoEl) return finish();

      const word = wordEl.getBoundingClientRect();
      const logo = logoEl.getBoundingClientRect();

      // Line up centres, not top-left corners: the flex word and the inline
      // logo have different box heights, but their centres match.
      const dx = logo.left + logo.width / 2 - (word.left + word.width / 2);
      const dy = logo.top + logo.height / 2 - (word.top + word.height / 2);
      const s = logo.width / word.width;

      anim = wordEl.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${dx}px, ${dy}px) scale(${s})`,
          },
        ],
        {
          duration: FLY_MS,
          easing: "cubic-bezier(.6,0,.2,1)",
          fill: "forwards",
        },
      );
      anim.onfinish = () => finish();
    }

    // Start the fly-in once the last corner cell has cleared.
    const flyTimer = setTimeout(flyToLogo, total);

    // Hard cap: if anything above fails, end the intro anyway.
    const capTimer = setTimeout(() => finish(), total + FLY_MS + 500);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(capTimer);
      anim?.cancel();
    };
  }, [ready, total]);

  useLayoutEffect(() => {
    const logo = document.getElementById("navLogo");
    if (logo) logo.style.visibility = "hidden";
    return () => {
      if (logo) logo.style.visibility = "";
    };
  }, []);

  return (
    <div
      id="introTransition"
      aria-hidden="true"
      style={
        {
          "--cols": cols,
          "--rows": rows,
          "--cell-ms": `${CELL_MS}ms`,
        } as CSSProperties
      }
      className={ready ? "playing" : undefined}
    >
      {Array.from({ length: cols * rows }, (_, index) => (
        <div
          key={index}
          className="cell"
          style={{ animationDelay: `${getDelay(cols, rows, index)}ms` }}
        ></div>
      ))}

      <div ref={wordRef} className="word font-display fs-heading">
        {"Carl".split("").map((letter, i) => (
          <span
            key={i}
            style={{ animationDelay: `${DROP_START_MS + i * DROP_STEP_MS}ms` }}
          >
            {letter}
          </span>
        ))}
      </div>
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

function getDelay(colCount: number, rowCount: number, index: number) {
  const cx = (colCount - 1) / 2;
  const cy = (rowCount - 1) / 2;

  const col = index % colCount; // position of a single cell within the row
  const row = Math.floor(index / colCount); // how many full rows came before

  const delay = START_MS + Math.hypot(col - cx, row - cy) * STEP_MS;
  return delay;
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
