import { Mower } from "./Entities/Mower.js";
import { Position } from "./ValueObjects/Position.js";
import { ForwardInstruction, PossibleRotations, RotationType } from "./ValueObjects/RotationType.js";

export class MoveMower {


  execute(startedPosition: Position, moves: (RotationType|ForwardInstruction)[]): Mower {
    const mower = new Mower(startedPosition);
    if (moves.length > 0) {

      for (const move of moves) {
        if (PossibleRotations.includes(move as RotationType)) {
          mower.changeOrientation(move as RotationType);

          //TODO maybe a method like isForwardInstruction
        } else if (move == 'F') {
          mower.move();
        }
      }
    }

    return mower;
  }
}
