import { Grid } from "../core/Entities/Grid";
import { Mower } from "../core/Entities/Mower";
import { GardenService } from "../core/Services/GardenService";
import { Instruction } from "../core/ValueObjects/Instruction";
import { Position } from "../core/ValueObjects/Position";


describe('GardenService', () => {

  it('should move to one step to the north', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(2, 2)
    const moves = [new Instruction('F')]
    const position = Position.create({ x: 0, y: 0, orientation: 'N' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should move to one step to the south', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(2, 2)
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 0, y: 1, orientation: 'S' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(0);
  });

  it('should move to one step to the east', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(2, 2)
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 0, y: 0, orientation: 'E' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should move to one step to the west', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(2, 2)
    const moves = [new Instruction('F')]

    const position = Position.create({ x: 1, y: 0, orientation: 'W' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(0);
  });

  it('should change direction using a list of moves rotation', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(33, 33)
    const moves = [new Instruction('L')]
    const position = Position.create({ x: 32, y: 11, orientation: 'W' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(32);
    expect(mower.getPosition().y).toBe(11);
  });

  it('should change direction using a list moves, 1 rotations and 1 forward', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(4, 4)
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 4, y: 2, orientation: 'W' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(4);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should change direction using a list moves, 2 rotations and 2 forward', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const grid = new Grid(4, 3)
    const moves = [new Instruction('L'), new Instruction('F'), new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 3, y: 2, orientation: 'W' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().orientation).toBe('E');
    expect(mower.getPosition().x).toBe(4);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should discard forward move when there will be a collision', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 1, y: 1, orientation: 'W' });


    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const grid = new Grid(2, 2)
    const anotherMower = new Mower(Position.create({ x: 1, y: 0, orientation: 'N' }))
    grid.placeMower(anotherMower);
    const { mower } = await usecase.mow(grid, startedMower, moves, stub);

    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(1);
  });


  it('should discard forward move when there will be a collision', async () => {
    const stub = jest.fn( async () => console.log('notify'));
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 1, y: 1, orientation: 'W' });


    const startedMower = new Mower(position);
    const service = new GardenService();
    const grid = new Grid(2, 2)
    const anotherMower = new Mower(Position.create({ x: 1, y: 0, orientation: 'N' }))
    grid.placeMower(anotherMower);
    const result = await service.mow(grid, startedMower, moves, stub);

    const mower = result.mower;


    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(1);
  });

  it('should discard forward move when the mower will be out of the grid vertically', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 1, y: 0, orientation: 'W' });


    const startedMower = new Mower(position);
    const service = new GardenService();
    const grid = new Grid(2, 2)
    const result = await service.mow(grid, startedMower, moves, stub);

    const mower = result.mower;


    expect(mower.getPosition().orientation).toBe('S');
    expect(mower.getPosition().x).toBe(1);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should discard forward move when the mower will be out of the grid horizontally', async () => {
        const stub = jest.fn( async () => console.log('notify'));
    const moves = [new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 0, y: 0, orientation: 'N' });


    const startedMower = new Mower(position);
    const service = new GardenService();
    const grid = new Grid(2, 2)
    const result = await service.mow(grid, startedMower, moves, stub);

    const mower = result.mower;


    expect(mower.getPosition().orientation).toBe('W');
    expect(mower.getPosition().x).toBe(0);
    expect(mower.getPosition().y).toBe(0);
  });


  it('should for forward when the instruction was validated', async () => {
    const grid = new Grid(4, 3)
    const stub = jest.fn( async () => console.log('notify'));
    const moves = [new Instruction('L'), new Instruction('F'), new Instruction('L'), new Instruction('F')]
    const position = Position.create({ x: 3, y: 2, orientation: 'W' });

    const startedMower = new Mower(position);
    const usecase = new GardenService();
    const { mower } = await usecase.mow(grid, startedMower, moves, stub, stub);

    expect(mower.getPosition().orientation).toBe('E');
    expect(mower.getPosition().x).toBe(4);
    expect(mower.getPosition().y).toBe(1);
  });
});
