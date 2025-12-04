import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

const input = `
..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
`;

describe('day 4 sample tests', () => {
  it('should return a result of 13 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(13);
  });

  it('should return a result of 43 from the sample input for star 2', () => {
    expect(starTwo(parseInput(input))).toEqual(43);
  });
});
