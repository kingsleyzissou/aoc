import type { Bank } from './types';

export const parseInput = (input: string): Bank[] =>
  input
    .trim()
    .split('\n')
    .map((line) => {
      return {
        batteries: line.split('').map((char) => Number.parseInt(char)),
      };
    });
