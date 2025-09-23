import { Mower } from "./Mower";

export type Cells = (string | null)[][];


export class Grid {
  private cells: Cells;

  constructor(public width: number, public height: number) {
    this.cells = Array.from({ length: height + 1 }, () =>
      Array.from({ length: width + 1 }, () => null)
    );
  }

  isOccupied(x: number, y: number): boolean {
    return !!this.cells[y]?.[x];
  }

  isIn(x: number, y: number): boolean {
    return x >= 0 && x <= this.width && y >= 0 && y <= this.height;
  }

  placeMower(mower: Mower) {
    this.cells[mower.getPosition().y][mower.getPosition().x] = mower.getID();
  }

  removeMower(x: number, y: number): void {
    if (this.cells[y]) {
      console.log(`[info] remove in position x:${x} and y: ${y}`)
      this.cells[y][x] = null;
    }
  }
}
