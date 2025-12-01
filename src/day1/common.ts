import type { Instructions } from './types';

export const parseInput = (input: string): Instructions[] =>
  input
    .trim()
    .split('\n')
    .map((line) => {
      const direction = line.charAt(0);
      return {
        direction,
        rotations: Number.parseInt(line.slice(1, line.length)),
      };
    });
