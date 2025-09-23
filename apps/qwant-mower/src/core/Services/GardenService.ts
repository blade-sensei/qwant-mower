import { Grid } from "../Entities/Grid";
import { Mower } from "../Entities/Mower";
import { Instruction } from "../ValueObjects/Instruction";

export class GardenService {
  mow(grid: Grid, mower: Mower, moves: Instruction[]) {
      console.log(`[info] current grid`, grid);
    for (const move of moves) {
      if (move.isRotation()) {
        mower.changeOrientation(move);
      } else if (move.isForward()) {
        console.log(`[info] id: ${mower.getID()} try to move from ${mower.getPosition().x}-${mower.getPosition().y} orientation: ${mower.getPosition().orientation}`);
        const next = mower.nextMove();
        if (!grid.isIn(next.x, next.y)) {
          console.log(`[info] move of mower ${mower.getID()} discarded out of grid`, next);
          continue;
        }

        if (grid.isOccupied(next.x, next.y)) {
          console.log(`[info] move of mower ${mower.getID()} discarded next move`, mower.nextMove());
          continue;
        }
        grid.removeMower(mower.getPosition().x, mower.getPosition().y);
        mower.move();
        console.log(`[info] id: ${mower.getID()} moved to ${mower.getPosition().x}-${mower.getPosition().y}`);
        grid.placeMower(mower);
      }
    }

    return { grid, mower }
  }
}
