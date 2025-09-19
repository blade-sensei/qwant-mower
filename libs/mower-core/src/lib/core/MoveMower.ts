import { Position } from "./ValueObjects/Position.js";

export class MoveMower {


  execute(startedPosition: Position) {

      const position = startedPosition.props;
      let nextX = position.x;
      let nextY = position.y;


      //TODO: peut etre a refactorer pour ne pas utiliser un if/switch
      if (position.orientation === 'S') {
        nextY = position.y - 1;
      } else if(position.orientation === 'N') {
        nextY = position.y + 1;
      }
      else if (position.orientation === 'E') {
        nextX = position.x + 1;
      } else if (position.orientation === 'O') {
        nextX = position.x - 1;
      }

      return {
        position: {
          x: nextX,
          y: nextY,
          orientation: position.orientation
        }
      }
  }
}
