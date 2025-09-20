export type InstructionType = 'L' | 'R' | 'F';

export class Instruction {
  constructor(public readonly type: InstructionType) {}

  isRotation(): boolean {
    return this.type === 'L' || this.type === 'R';
  }

  shouldRotateToLeft() {
    return this.type === 'L'
  }

  shouldRotateToRight()
  {
    return this.type === 'R';
  }

  isForward(): boolean {
    return this.type === 'F';
  }
}
