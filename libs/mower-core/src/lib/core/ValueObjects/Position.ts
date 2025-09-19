export interface PositionProps {
  x: number;
  y: number;
  orientation: string;
}


export class Position {
  private constructor(private properties: PositionProps) {
  }


  static create(props: PositionProps): Position {

    const position = new Position(props);
    return position;
  }

  get props() {
    return this.properties;
  }
}
