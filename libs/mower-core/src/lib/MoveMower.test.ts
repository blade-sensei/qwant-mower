import { mowerCore } from './mower-core.js';

describe('MoveMower Usecase', () => {
  it('should work', () => {
    expect(mowerCore()).toEqual('mower-core');
  });
});
