import { Mower } from "./Entities/Mower.js";
import { Instruction } from "./ValueObjects/Instruction.js";
import { Position } from "./ValueObjects/Position.js";

export class MoveMower {


  execute(startedPosition: Position, moves: Instruction[]): Mower {
    const mower = new Mower(startedPosition);
    if (moves.length > 0) {

      for (const move of moves) {
        if (move.isRotation()) {
          mower.changeOrientation(move);

          //TODO maybe a method like isForwardInstruction
        } else if (move.isForward()) {
          mower.move();
        }
      }
    }

    return mower;
  }
}
