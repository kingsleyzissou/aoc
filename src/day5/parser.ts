import type { Database } from './types';

export const parseInput = (input: string): Database => {
  const [ranges, items] = input.trim().split('\n\n');

  return {
    items: items!
      .trim()
      .split('\n')
      .map((x) => Number.parseInt(x)),
    ranges: ranges!
      .trim()
      .split('\n')
      .map((line) => {
        const [start, end] = line.trim().split('-');
        return {
          start: Number.parseInt(start!),
          end: Number.parseInt(end!),
        };
      }),
  };
};
