import { MoveMower } from './core/MoveMower.js';
import { Position } from './core/ValueObjects/Position.js';

describe('MoveMower Usecase', () => {
  it('should move to one step to the north', () => {
    const moves: string[] = ['F']
    const position = Position.create({ x: 0, y: 0, orientation: 'N' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should move to one step to the south', () => {
    const moves: string[] = ['F']

    const position = Position.create({ x: 0, y: 0, orientation: 'S' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(-1);
  });

  it('should move to one step to the east', () => {
    const moves: string[] = ['F']

    const position = Position.create({ x: 0, y: 0, orientation: 'E' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should move to one step to the ouest', () => {
    const moves: string[] = ['F']

    const position = Position.create({ x: 0, y: 0, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().x).toBe(-1);
    expect(mower.getPosition().y).toBe(0);
  });

  it('should change direction using a list of moves rotation', () => {
    const moves = ['L']
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(32);
    expect(mower.getPosition().y).toBe(11);
  });

  it('should change direction using a list moves, 1 rotations and 1 forward', () => {
    const moves = ['L', 'F']
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(32);
    expect(mower.getPosition().y).toBe(10);
  });

    it('should change direction using a list moves, 2 rotations and 2 forward', () => {
    const moves = ['L', 'F', 'L', 'F']
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

    const usecase = new MoveMower();
    const mower = usecase.execute(position, moves);

    expect(mower.getPosition().orientation).toBe('E');
    expect(mower.getPosition().x).toBe(33);
    expect(mower.getPosition().y).toBe(10);
  });
});
