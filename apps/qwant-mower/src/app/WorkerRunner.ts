import { MowerTask, TaskGenerator } from "./TaskGenerator";
import { GardenWorker } from "./GardenWorker";
import { Grid } from "../core/Entities/Grid";

export class WorkerRunner
{


  async run(fileName: string)
  {
    let gridSize: number[] | null = null;
    let grid: Grid | null = null;
    let batch: MowerTask[] = [];


    const taskGenerator = new TaskGenerator();
    for await (const mower of taskGenerator.generateMowerTasks(fileName)) {

     if (!gridSize) {
      gridSize = mower.gridSize.split(" ").map(Number);
      grid = new Grid(gridSize[0], gridSize[1])
    }

    batch.push(mower);

    if (batch.length === 1) {
      console.log('[info] running batch start');
      const worker = new GardenWorker()
      console.log('[info] batch to process', batch);
       await worker.runWorker(batch, grid!);
      batch = [];
    }
  }
  }
}
