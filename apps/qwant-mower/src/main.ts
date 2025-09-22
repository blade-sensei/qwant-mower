import path from "path";
import { WorkerRunner } from "./app/WorkerRunner";


console.log('running main..');

async function main() {
   const fileName = path.join(__dirname, "./mowers.txt");
  const worker = new WorkerRunner();
  await worker.run(fileName);
}

main().then((res) => {
  console.log('res', res);
}).catch((err) => console.log(err))
