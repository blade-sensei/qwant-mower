import { MoveMower } from './core/MoveMower.js';
import { Position } from './core/ValueObjects/Position.js';

describe('MoveMower Usecase', () => {
  it('should move to one step to the north', () => {
    const position =  Position.create({ x: 0, y: 0, orientation: 'N' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should move to one step to the south', () => {
    const position = Position.create({ x: 0, y: 0, orientation: 'S' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(-1);
  });

  it('should move to one step to the east', () => {
    const position = Position.create({ x: 0, y: 0, orientation: 'E' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position);

    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should move to one step to the ouest', () => {
    const position = Position.create({ x: 0, y: 0, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position);

    expect(mower.getPosition().x).toBe(-1);
    expect(mower.getPosition().y).toBe(0);
  });

  it('should move to one step to the ouest with different start position', () => {
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position);

    expect(mower.getPosition().x).toBe(31);
    expect(mower.getPosition().y).toBe(11);
  });
});
