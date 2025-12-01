import { expect, describe, it } from 'bun:test';

import { parseInput } from './common';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

const input = `
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`;

describe('day 1 sample tests', () => {
  it('should return a result of 3 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(3);
  });

  it('should return a result of 6 from the sample input for star 2', () => {
    expect(starTwo(parseInput(input))).toEqual(6);
  });
});
