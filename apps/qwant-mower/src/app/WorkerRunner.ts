import { MowerTask, TaskGenerator } from "./TaskGenerator";
import { GardenWorker } from "./GardenWorker";

export class WorkerRunner
{


  async run(fileName: string)
  {
    let grid: number[] | null = null;
    let batch: MowerTask[] = [];


    const taskGenerator = new TaskGenerator();
    for await (const mower of taskGenerator.generateMowerTasks(fileName)) {

     if (!grid) {
      grid = mower.gridSize.split(" ").map(Number);
    }

    batch.push(mower);

    if (batch.length === 2) {
      console.log('[info] running batch start');
      const worker = new GardenWorker()
      console.log('[info] batch to process', batch);
       await worker.runWorker(batch, grid);
      batch = [];
    }
  }
  }
}
