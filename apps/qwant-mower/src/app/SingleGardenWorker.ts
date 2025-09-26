
import { parentPort } from "worker_threads";
import { MowerTask } from "./TaskGenerator";
import { Mower } from "../core/Entities/Mower";
import { GardenService } from "../core/Services/GardenService";
import { Position } from "../core/ValueObjects/Position";
import { Orientation } from "../core/ValueObjects/Orientation";
import { Instruction } from "../core/ValueObjects/Instruction";


async function simulateMower(request: { task: MowerTask }, callback: (mower: Mower) => Promise<void>) {
  const service = new GardenService();
  //service.mow(request.task)
  //const task = request.task;
  //const positions = task.position.split(' ');
  //const positionStart = Position.create({x: Number(positions[0]), y: Number(positions[1]), orientation: positions[2] as Orientation})
  //const mower = new Mower(positionStart);
  //const instructions = task.instructions.split('').map((instruction) => new Instruction(instruction as InstructionType))
  //const result = await service.mow(request.grid, mower, instructions, callback);
  return { resultAfterMove: {} };
}
const mowers = new Map<string, Mower>();

parentPort?.on("message", (request: any) => {
  //const grid = new Grid(request.gridSize[0], request.gridSize[1])
  if (request.type === 'INIT_PROCESS') {
    for (const mo of request.data) {
      //create mowers
      const position = Position.create({ x: mo.position.x, y: mo.position.y, orientation: mo.position.orientation as Orientation });

      const mower = Mower.restore({ position, id: mo.id });
      mowers.set(mower.getID(), mower);
    }
  }

  if (request.type === 'INSTRUCTIONS') {
    for (const mo of request.data) {
      console.log('receive message of type instructions 2', mo.instructions);
      //create

      //on va estimer que pour l isntant on trouve tout le temps un mower mais il fautdra mettre une checker plus tard
      const mower = mowers.get(mo.id)!;

      for (const instruction of mo.instructions) {
        const instructionVO = new Instruction(instruction);
        console.log('single garden: start instructions', instructionVO);
        if (instructionVO.isRotation())
        {
          //ICI IL FAUT FAIRE ATTENTION QUE LE MOWER dans la list a changé orietantion
          mower?.changeOrientation(instructionVO);
          //tout simplement continuer la loop
          continue;
        }
        else if (instructionVO.isForward())
        {
          //demander a la grid
          const move = mower.nextMove();

          //envoyer ce move au main thread pour qu'il puisse verifier
          parentPort?.postMessage({
            type: 'MOVE_PROPOSAL',
            nextMove: { x: move.x, y: move.y, orientation: mower?.getPosition().orientation }
          } )
        }
      }
      //here we need a another LOOP
      //compute next movement and ask to the main thread if is valid
      //give a listner grid will return the valie
      //wait to the value response of main thread
      //in the main thread the grid will be already updates
      //so in this iteration if the main thead give de validation OK
      //the mower will move...
      //if not we will discard the moment, so the next movement will be correct
      //SO ON
      //then do it for the next movement...
      //until all movement are ok
    };
    //once all the movements are ok, return a message to the worker "moves finished for mower"

    //after all the "MOWERS" have been finished... return a message to the worker
    //so the worker will close the worker
    //

    console.log('start process instructions with mowers...');


    console.log(mowers);

    parentPort?.postMessage({ type: 'BATCH_FINISHED' });
  }

  const ack = async (mower: Mower) => {
    return new Promise<void>((resolve) => {
      parentPort?.once('message', (msg) => {
        if (msg === 'ACK') {
          console.log('movement validé continuer');
          resolve();
        }
      });
      parentPort?.postMessage({ mower });
    });
  };

  // for (const task of request.data) {
  //   console.log('executing task', task);
  //   const results = simulateMower({task: task}, ack);
  //   parentPort?.postMessage(results);
  // }
});
