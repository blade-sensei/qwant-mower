export class MoveMower {


  execute(position: { x: number; y: number; orientation: string }) {


      let nextX = position.x;
      let nextY = position.y;


      if (position.orientation === 'S') {
        nextY = position.y - 1;
      } else if(position.orientation === 'N') {
        nextY = position.y + 1;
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
