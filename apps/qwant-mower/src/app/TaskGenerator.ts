import { createReadStream } from "fs";
import { createInterface } from 'readline'


export interface MowerTask {
  position: string;
  instructions: string;
  gridSize: string;
}

export class TaskGenerator {


  async *generateMowerTasks(fileName: string): AsyncGenerator<MowerTask> {
    const fileStream = createReadStream(fileName, "utf-8");
  const rl = createInterface({ input: fileStream, crlfDelay: Infinity });

  let gridSize: string | null = null;
  let position: string | null = null;

  for await (const line of rl) {
    console.log(`process line `, line);
    const instructionsLine = line.trim();
    if (!instructionsLine) continue;

    if (!gridSize) {
      gridSize = instructionsLine;
      console.log("Grid size:", gridSize);
      continue;
    }

    if (!position) {
      position = instructionsLine;
    } else {
      yield {
        position,
        instructions: instructionsLine,
        gridSize,
      };
      position = null;
    }
  }
  }
}
