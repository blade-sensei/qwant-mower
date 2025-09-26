import path from "path";
import { Worker } from "worker_threads";
import { MowerTask } from "./TaskGenerator";
import { Grid } from "../core/Entities/Grid";
import { Position } from "../core/ValueObjects/Position";
import { Mower } from "../core/Entities/Mower";
import { Orientation } from "../core/ValueObjects/Orientation";


export class GardenWorker {

 async runWorker(tasks: MowerTask[], grid: Grid): Promise<void> {
  return new Promise((resolve, reject) => {
    const singleWorker = path.join(__dirname, "./SingleGardenWorker.js");
    const worker = new Worker(singleWorker);
    const mowers = tasks.map((value) => {
      const pos = value.position.split(' ');

      const start  = { x: Number(pos[0]), y: Number(pos[1]), orientation: pos[2]};
      const instructions = value.instructions.split('');
      const position = Position.create({x: start.x, y: start.y, orientation: start.orientation as Orientation});
      const mower = new Mower(position)
      return {position: {x: mower.getPosition().x, y: mower.getPosition().y, orientation: mower.getPosition().orientation}, id: mower.getID(), instructions: instructions}
    })
    worker.postMessage({type: 'INIT_PROCESS', data: mowers});

    worker.postMessage({type: 'INSTRUCTIONS', data: mowers});

    worker.on("message", (message) => {
      //todo: ici recevoir le message de chaque movement de mower d'un worker pour chaquer les collisions
      //si lo movement peut se faire alors placer/deplacer le mower dans la grille
      //si tout est ok envoyer l affirmaton ou non aec un worker.postMessage pour notifier qu il peut continuer a traiter le prochain movement

      if (message.type === 'MOVE_PROPOSAL')
        {

          console.log('demannde de mouvement', message);
          //check si le mouvement peut se faire en utilisant la grid
          //si cest possible alors modifier la grid
          if (grid.isOccupied(message.nextMove.x, message.nextMove.y))
          {
            console.log('occupé');
            //renvoyer une message de occupee vers le single garden pour qu il ne change pas l etat
          }
          else
          {
            grid.removeMower(message.nextMove.x, message.nextMove.y);
          }
          worker.postMessage('ACK');
      }
      if (message.type === 'BATCH_FINISHED')
      {
        worker.terminate();
        resolve();
       }
    });
    worker.on("error", reject);
  });
}
}

