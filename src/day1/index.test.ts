import { expect, describe, it } from 'bun:test';

import { parseInput } from './common';
import { starOne } from './starOne';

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
});
