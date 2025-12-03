import type { Bank } from './types';

export const starTwo = (banks: Bank[]) => {
  let sum = 0;

  for (const { batteries } of banks) {
    // monotonic stack
    const stack = [];
    let removals = batteries.length - 12;

    for (const battery of batteries) {
      while (
        stack.length > 0 &&
        removals > 0 &&
        stack[stack.length - 1]! < battery
      ) {
        stack.pop();
        removals--;
      }
      stack.push(battery);
    }

    // trim from the end if there are still removals
    stack.splice(-1 * removals, removals);
    sum = sum + Number.parseInt(stack.join(''));
  }

  return sum;
};
