export type Grid = {
  cols: number;
  rows: number;
};

/**
 * Work out how many cells fit the viewport for the grid transitions.
 * Smaller cells on narrow screens so the grid doesn't look blocky.
 */
export function getGrid(): Grid {
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;

  const cellSize = width < 700 ? 60 : 100;

  return {
    cols: Math.floor(width / cellSize),
    rows: Math.floor(height / cellSize),
  };
}
