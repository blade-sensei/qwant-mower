import { Mower } from "./Entities/Mower.js";
import { Instruction } from "./ValueObjects/Instruction.js";

export class MoveMower {


  execute(mower: Mower, moves: Instruction[]): Mower {
    if (moves.length > 0) {
      for (const move of moves) {
        if (move.isRotation()) {
          mower.changeOrientation(move);
        } else if (move.isForward()) {
          mower.move();
        }
      }
    }

    return mower;
  }
}
