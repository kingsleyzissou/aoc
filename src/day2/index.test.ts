import { expect, describe, it } from 'bun:test';

import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

const input = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`;

describe('day 2 sample tests', () => {
  it('should return a result of 1227775554 from the sample input for star 1', () => {
    expect(starOne(parseInput(input))).toEqual(1227775554);
  });

  it('should return a result of 4174379265 from the sample input for star 2', () => {
    expect(starTwo(parseInput(input))).toEqual(4174379265);
  });
});
