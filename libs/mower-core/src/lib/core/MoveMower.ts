import { Mower } from "./Entities/Mower.js";
import { Position } from "./ValueObjects/Position.js";

export class MoveMower {


  execute(startedPosition: Position) {
      const mower = new Mower(startedPosition);
      mower.move();
      return mower;
  }
}
