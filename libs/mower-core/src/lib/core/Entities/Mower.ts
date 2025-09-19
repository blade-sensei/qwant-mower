import { RotationType } from "../ValueObjects/RotationType.js";
import { Orientation } from "../ValueObjects/Orientation.js";
import { Position } from "../ValueObjects/Position.js";

export class Mower {
  changeOrientation(rotationType: RotationType) {
    const orientations: Orientation[] = ['N', 'E', 'S', 'W'];
    const currentIndex = orientations.indexOf(this._position.orientation);
    let newIndex = currentIndex;
    if (rotationType === 'L') {
      newIndex = (currentIndex - 1 + orientations.length) % orientations.length;
    } else if (rotationType === 'R') {
      newIndex = (currentIndex + 1) % orientations.length;
    }
    this._position = Position.create({
      x: this._position.x,
      y: this._position.y,
      orientation: orientations[newIndex]
    });

  }
  private _position: Position;

  constructor(initialPosition: Position) {
    this._position = initialPosition;
  }

  getPosition(): Position {
    return this._position;
  }

  move() {
    let nextX = this._position.x;
    let nextY = this._position.y;
    if (this._position.orientation === 'S') {
      nextY = this._position.y - 1;
    } else if (this._position.orientation === 'N') {
      nextY = this._position.y + 1;
    }
    else if (this._position.orientation === 'E') {
      nextX = this._position.x + 1;
    } else if (this._position.orientation === 'W') {
      nextX = this._position.x - 1;
    }

    this._position = Position.create({
      x: nextX,
      y: nextY,
      orientation: this._position.orientation
    });
  }
}
