import { Orientation } from "../ValueObjects/Orientation.js";
import { Position } from "../ValueObjects/Position.js";
import { Instruction } from "../ValueObjects/Instruction.js";
import { IDGenerator } from "../Services/IDGenerator.js";

export class Mower {
  private position: Position;
  private id: string = IDGenerator.generate();

    constructor(initialPosition: Position) {
    this.position = initialPosition;
  }

  static restore(props: {position: Position, id: string})
  {
    const result = new Mower(props.position);
    result.setId(props.id);
    return result;
  }

  private setId(id: string)
  {
    this.id = id;
  }

  changeOrientation(rotationType: Instruction) {
    const orientations: Orientation[] = ['N', 'E', 'S', 'W'];
    const currentIndex = orientations.indexOf(this.position.orientation);
    let newIndex = currentIndex;
    if (rotationType.shouldRotateToLeft()) {
      newIndex = (currentIndex - 1 + orientations.length) % orientations.length;
    } else {
      newIndex = (currentIndex + 1) % orientations.length;
    }
    this.position = Position.create({
      x: this.position.x,
      y: this.position.y,
      orientation: orientations[newIndex]
    });
  }

  getID() {
    return this.id;
  }

  getPosition(): Position {
    return this.position;
  }

  nextMove(): Position
  {
    let nextX = this.position.x;
    let nextY = this.position.y;
    if (this.position.orientation === 'S') {
      nextY = this.position.y - 1;
    } else if (this.position.orientation === 'N') {
      nextY = this.position.y + 1;
    }
    else if (this.position.orientation === 'E') {
      nextX = this.position.x + 1;
    } else {
      nextX = this.position.x - 1;
    }

    return Position.create({
      x: nextX,
      y: nextY,
      orientation: this.position.orientation
    });
  }

  move() {
    this.position = this.nextMove();
  }
}
