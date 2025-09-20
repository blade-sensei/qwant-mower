import { Mower } from './core/Entities/Mower.js';
import { MoveMower } from './core/MoveMower.js';
import { Instruction } from './core/ValueObjects/Instruction.js';
import { Position } from './core/ValueObjects/Position.js';

describe('MoveMower Usecase', () => {
  it('should move to one step to the north', () => {
    const moves = [new Instruction('F')]
    const position = Position.create({ x: 0, y: 0, orientation: 'N' });

    const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should move to one step to the south', () => {
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 0, y: 0, orientation: 'S' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(-1);
  });

  it('should move to one step to the east', () => {
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 0, y: 0, orientation: 'E' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should move to one step to the ouest', () => {
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 0, y: 0, orientation: 'W' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().x).toBe(-1);
    expect(mower.getPosition().y).toBe(0);
  });

  it('should change direction using a list of moves rotation', () => {
    const moves = [new Instruction('L')]
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(32);
    expect(mower.getPosition().y).toBe(11);
  });

  it('should change direction using a list moves, 1 rotations and 1 forward', () => {
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(32);
    expect(mower.getPosition().y).toBe(10);
  });

  it('should change direction using a list moves, 2 rotations and 2 forward', () => {
    const moves = [new Instruction('L'), new Instruction('F'), new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

     const startedMower = new Mower(position);
    const usecase = new MoveMower();
    const mower = usecase.execute(startedMower, moves);

    expect(mower.getPosition().orientation).toBe('E');
    expect(mower.getPosition().x).toBe(33);
    expect(mower.getPosition().y).toBe(10);
  });
});
