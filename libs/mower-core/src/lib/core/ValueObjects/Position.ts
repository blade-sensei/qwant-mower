import { Orientation } from "./Orientation.js";

export interface PositionProps {
  x: number;
  y: number;
  orientation: Orientation;
}


export class Position {
  private constructor(private properties: PositionProps) {
  }


  static create(props: PositionProps): Position {

    const position = new Position(props);
    return position;
  }

  get x() {
    return this.properties.x;
  }

  get y() {
    return this.properties.y;
  }

  get orientation() {
    return this.properties.orientation;
  }
}
