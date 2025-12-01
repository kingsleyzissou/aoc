import { Dial } from './dial';
import type { Instructions } from './types';

export const starTwo = (instructions: Instructions[]) => {
  let count = 0;
  const dial = new Dial();
  let passedZero = false;

  for (const { direction, rotations } of instructions) {
    count = count + Math.floor(rotations / 100);

    if (direction === 'L') {
      passedZero = dial.decrease(rotations % 100);
    } else if (direction === 'R') {
      passedZero = dial.increase(rotations % 100);
    }

    if (dial.current === 0 || passedZero) {
      count++;
    }
  }

  return count;
};
