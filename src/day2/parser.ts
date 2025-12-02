import type { Range } from './types';

export const parseInput = (input: string): Range[] =>
  input
    .trim()
    .split(',')
    .map((range) => {
      const [start, end] = range.split('-');
      return {
        start: Number.parseInt(start!),
        end: Number.parseInt(end!),
      };
    });
