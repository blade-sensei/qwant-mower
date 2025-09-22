import { Grid } from "../Entities/Grid";
import { Mower } from "../Entities/Mower";
import { Instruction } from "../ValueObjects/Instruction";

export class GardenService {
  mow(grid: Grid, mower: Mower, moves: Instruction[]) {
    for (const move of moves) {
      if (move.isRotation()) {
        mower.changeOrientation(move);
      } else if (move.isForward()) {
        const next = mower.nextMove();
        if (!grid.isIn(next.x, next.y)) {
          console.log(`[info] move of mower ${mower.getID()} discarded out of grid`, next);
          continue;
        }

        if (grid.isOccupied(next.x, next.y)) {
          console.log(`[info] move of mower ${mower.getID()} discarded next move`, mower.nextMove());
          continue;
        }
        mower.move();
        grid.placeMower(mower);
        console.log('[info] current grid', grid);

      }
    }

    return { grid, mower }
  }
}
