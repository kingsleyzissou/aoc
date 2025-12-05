import type { Database } from './types';

export const starOne = ({ items, ranges }: Database) => {
  let sum = 0;

  for (const item of items) {
    for (const { start, end } of ranges) {
      if (item >= start && item <= end) {
        sum++;
        break;
      }
    }
  }

  return sum;
};
