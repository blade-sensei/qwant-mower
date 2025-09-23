import path from "path";
import { Worker } from "worker_threads";
import { MowerTask } from "./TaskGenerator";


export class GardenWorker {

 async runWorker(tasks: MowerTask[], gridSize: number[]): Promise<{ finalPosition: string }[]> {
  return new Promise((resolve, reject) => {
    const singleWorker = path.join(__dirname, "./SingleGardenWorker.js");
    const worker = new Worker(singleWorker);
    worker.postMessage({tasks, gridSize});

    worker.on("message", (message) => {
      console.log('ici message', message.resultAfterMove.grid);
    });
    worker.on("error", reject);
  });
}
}

