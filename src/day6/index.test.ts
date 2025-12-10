import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';

const input = `
123 328  51 64
 45 64  387 23
  6 98  215 314
*   +   *   +
`;

describe('day 6 sample tests', () => {
  it('should return a result of 4277556 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(4277556);
  });
});
