import { MowerTask, TaskGenerator } from './../app/TaskGenerator';
import path from "path";


describe('TaskGenerator', () => {

  it('should generate 2 tasks using reading the input file of mowers', async () => {
    //TODO: to avoid coupling with file (technical detail) maybe later we can use an abstraction like IMovesReader.read()
    //then generator will not do and know the technical details about how the moves are extracted (from file or external source)
    const fileName = path.join(__dirname, "./fixtures/mower.txt");
    const generator = new TaskGenerator();
    const tasks: AsyncGenerator<MowerTask> = await generator.generateMowerTasks(fileName);

    let p = await tasks.next();
    expect(p.value).toEqual<MowerTask>({gridSize: "5 5", instructions: "LFLFLFLFF", position: "1 2 N"});
    p = await tasks.next();
    expect(p.value).toEqual({gridSize: "5 5", instructions: "FFRFFRFRRF", position: "3 3 E"})
    p = await tasks.next();
    expect(p.value).toBeUndefined();
  });
});
