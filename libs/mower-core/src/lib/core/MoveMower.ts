import { Mower } from "./Entities/Mower.js";
import { Position } from "./ValueObjects/Position.js";

export class MoveMower {


  execute(startedPosition: Position, moves: string[]): Mower {
    const mower = new Mower(startedPosition);
    if (moves.length > 0) {
      const move = moves[0] as 'L' | 'R';
      mower.changeOrientation(move);
    }

    mower.move();
    return mower;
  }
}
