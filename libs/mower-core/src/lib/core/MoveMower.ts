import { Mower } from "./Entities/Mower.js";
import { Position } from "./ValueObjects/Position.js";
import { RotationType } from "./ValueObjects/RotationType.js";

export class MoveMower {


  execute(startedPosition: Position, moves: string[]): Mower {
    const mower = new Mower(startedPosition);
    if (moves.length > 0) {

      for (const move of moves) {
        if (['L', 'R'].includes(move)) {
          mower.changeOrientation(move as RotationType);

        } else if (move == 'F') {
          mower.move();
        }
      }
    }

    return mower;
  }
}
