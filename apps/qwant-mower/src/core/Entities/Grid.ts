import { Mower } from "./Mower";


export class Grid {
  private cells: (string | null)[][];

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
}
