import { MowerTask, TaskGenerator } from "./TaskGenerator";
import { Grid } from "../core/Entities/Grid";

export class WorkerRunner
{


  async run(fileName: string)
  {
    let grid: Grid | null = null;
    let batch: MowerTask[] = [];


    const taskGenerator = new TaskGenerator();
    for await (const mower of taskGenerator.generateMowerTasks(fileName)) {

     if (!grid) {
      const [width, height] = mower.gridSize.split(" ").map(Number);
      grid = new Grid(width, height);
      console.log(`Grid initialized: ${width} x ${height}`);
    }

    batch.push(mower);

    if (batch.length === 2) {
      console.log('[info] running batch start');
      console.log(batch);
      //const results = await runWorker(batch);
      //applyResultsOneByOne(grid, results);
      batch = [];
    }
  }

  // Process remaining mowers

  console.log("Final grid:", grid);
  }
}
