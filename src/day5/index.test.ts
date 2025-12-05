import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

const input = `
3-5
10-14
16-20
12-18

1
5
8
11
17
32
`;

describe('day 5 sample tests', () => {
  it('should return a result of 3 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(3);
  });

  it('should return a result of 14 from the sample input for star 2', () => {
    expect(starTwo(parseInput(input))).toEqual(14);
  });
});
