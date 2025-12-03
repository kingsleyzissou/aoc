import type { Bank } from './types';

export const starOne = (banks: Bank[]) => {
  let sum = 0;

  for (const { batteries } of banks) {
    let clone = Array.from(batteries);

    // we have to ignore the last element
    // since it could be the largest, but
    // it can't be part of a two digit number
    clone.splice(-1, 1);
    clone.sort();

    const max = clone.pop();
    const maxIndex = batteries.indexOf(max!);

    clone = Array.from(batteries.slice(maxIndex + 1)).sort();
    const next = clone.pop();

    sum = sum + max! * 10 + next!;
  }

  return sum;
};
