import { MoveMower } from './core/MoveMower.js';

describe('MoveMower Usecase', () => {
  it('should move to one step to the north', () => {

    //give position depart
    const position = { x: 0, y: 0, orientation: 'N' };
    //when execute job

    const usecase = new MoveMower();
    const mower = usecase.execute(position);


    //then the final position is
    expect(mower.position.x).toBe(0);
    expect(mower.position.y).toBe(1);
  });

   it('should move to one step to the south', () => {

    //give position depart
    const position = { x: 0, y: 0, orientation: 'S' };
    //when execute job

    const usecase = new MoveMower();
    const mower = usecase.execute(position);


    //then the final position is

    expect(mower.position.x).toBe(0);
    expect(mower.position.y).toBe(-1);
  });
});
