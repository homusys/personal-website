import type { Grid } from "@/app/utils/get_grid";

/**
 * Animation delay for one grid cell: the farther the cell is from the
 * centre, the later it starts, so the animation spreads outward.
 *
 * @param grid the grid's column and row counts
 * @param index the cell's position in the grid, row by row
 * @param startMs delay before the centre cell starts
 * @param stepMs extra delay for each cell of distance from the centre
 */
export function getDelay(
  grid: Grid,
  index: number,
  startMs: number,
  stepMs: number,
) {
  const cx = (grid.cols - 1) / 2;
  const cy = (grid.rows - 1) / 2;

  const col = index % grid.cols; // position of a single cell within the row
  const row = Math.floor(index / grid.cols); // how many full rows came before

  return startMs + Math.hypot(col - cx, row - cy) * stepMs;
}
