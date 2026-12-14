import type { Grid } from "@/app/utils/get_grid";

export type DelayOrder = "center-first" | "edges-first";

/**
 * Animation delay for one grid cell, based on its distance from the center.
 * "center-first" starts the center cell first and spreads outward (the
 * intro). "edges-first" starts the corners first and closes in on the
 * center (a cover that reverses the intro).
 *
 * @param grid the grid's column and row counts
 * @param index the cell's position in the grid, row by row
 * @param startMs delay before the first cell starts
 * @param stepMs extra delay for each cell of distance from the first cell
 * @param order which cells start first
 */
export function getDelay(
  grid: Grid,
  index: number,
  startMs: number,
  stepMs: number,
  order: DelayOrder = "center-first",
) {
  const { distance, maxDistance } = getDistance(grid, index);
  const steps = order === "edges-first" ? maxDistance - distance : distance;
  return startMs + steps * stepMs;
}

/**
 *
 * @param grid the grid's column and row counts
 * @param index the cell's position in the grid, row by row
 */
export function getDistance(grid: Grid, index: number) {
  const cx = (grid.cols - 1) / 2;
  const cy = (grid.rows - 1) / 2;

  const col = index % grid.cols; // position of a single cell within the row
  const row = Math.floor(index / grid.cols); // how many full rows came before

  const distance = Math.hypot(col - cx, row - cy);
  // The corners are the farthest cells from the center.
  const maxDistance = Math.hypot(cx, cy);

  // A 1x1 grid's only cell is the center
  const closeness = maxDistance === 0 ? 1 : 1 - distance / maxDistance;

  return { distance, maxDistance, closeness };
}
