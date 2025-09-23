import { parentPort } from "worker_threads";
import { MowerTask } from "./TaskGenerator";
import { GardenService } from "../core/Services/GardenService";
import { Grid } from "../core/Entities/Grid";
import { Mower } from "../core/Entities/Mower";
import { Position } from "../core/ValueObjects/Position";
import { Orientation } from "../core/ValueObjects/Orientation";
import { Instruction, InstructionType } from "../core/ValueObjects/Instruction";


function simulateMower(request: {task: MowerTask, grid: Grid}) {
  const service = new GardenService();
  const task = request.task;
  const positions = task.position.split(' ');
  const positionStart = Position.create({x: Number(positions[0]), y: Number(positions[1]), orientation: positions[2] as Orientation})
  const mower = new Mower(positionStart);
  const instructions = task.instructions.split('').map((instruction) => new Instruction(instruction as InstructionType))
  const result = service.mow(request.grid, mower, instructions);
  return  { resultAfterMove: result};
}

parentPort?.on("message", (request: {tasks: MowerTask[], gridSize: number[]}) => {
  const grid = new Grid(request.gridSize[0], request.gridSize[1])

  for (const task of request.tasks) {
    const results = simulateMower({task: task, grid: grid});
    parentPort?.postMessage(results);
  }
});
