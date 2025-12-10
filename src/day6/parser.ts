import { off } from 'node:process';
import type { Matrix } from './types';

export const parseInput = (input: string): Matrix => {
  const lines = input.split('\n');
  // remove first & last lines because they're blank
  // we need to preserve the whitespace for this puzzle
  lines.unshift();
  lines.pop();

  const ops = lines
    .pop()!
    .split(/([*+]\s+)/)
    .filter((s) => s !== '');

  const nums: string[][] = [];
  let offset = 0;
  lines.forEach((line) => {
    for (let op in ops) {
      if (!nums[op]) nums[op] = [];
      const str = line.substring(offset, ops[op]?.length! + offset);
      if (str !== '') {
        nums[op].push(str);
        offset = offset + ops[op]!.length;
      }
    }
    offset = 0;
  });

  return {
    operators: ops.map((s) => s.trim()).reverse(),
    numbers: nums.reverse(),
  };
};
