import type { Range } from './types';

export const starTwo = (ranges: Range[]) => {
  let sum = 0;

  for (const { start, end } of ranges) {
    for (let i = start; i <= end; i++) {
      const text = i.toString();
      const length = text.length;

      for (let chunk = 1; chunk <= length / 2; chunk++) {
        if (length % chunk !== 0) continue;

        const pattern = text.slice(0, chunk);
        const repetitions = length / chunk;

        if (pattern.repeat(repetitions) === text) {
          sum = sum + i;
          break;
        }
      }
    }
  }

  return sum;
};
