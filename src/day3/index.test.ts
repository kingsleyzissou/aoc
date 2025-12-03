import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';

const input = `
987654321111111
811111111111119
234234234234278
818181911112111
`;

describe('day 3 sample tests', () => {
  it('should return a result of 357 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(357);
  });
});
