import type { Range } from './types';

export const starOne = (ranges: Range[]) => {
  let sum = 0;

  for (const { start, end } of ranges) {
    for (let i = start; i <= end; i++) {
      const text = i.toString();
      const half = Math.floor(text.length / 2);
      const first = text.slice(0, half);
      const second = text.slice(half);
      if (first === second) {
        sum = sum + i;
      }
    }
  }

  return sum;
};
