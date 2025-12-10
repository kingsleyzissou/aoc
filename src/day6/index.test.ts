import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// use a file since the editor strips away the whitespace
// at the end of a line
const input = await Bun.file('./src/day6/input.txt').text();

describe('day 6 sample tests', () => {
  it('should return a result of 4277556 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(4277556);
  });

  it('should return a result of 3263827 from the sample input for star 2', () => {
    expect(starTwo(parseInput(input))).toEqual(3263827);
  });
});
