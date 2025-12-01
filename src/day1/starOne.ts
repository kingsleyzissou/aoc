import { Dial } from './dial';
import type { Instructions } from './types';

export const starOne = (instructions: Instructions[]) => {
  let count = 0;
  const dial = new Dial();

  for (const { direction, rotations } of instructions) {
    if (direction === 'L') {
      dial.decrease(rotations % 100);
    } else if (direction === 'R') {
      dial.increase(rotations % 100);
    }

    if (dial.current === 0) {
      count++;
    }
  }

  return count;
};
