import type { Matrix } from './types';

const transpose = (matrix: number[][]): number[][] => {
  const cols = matrix[0]!.length;
  return Array.from({ length: cols }, (_, col) =>
    matrix.map((row) => {
      return row[col]!;
    }),
  );
};

export const parseInput = (input: string): Matrix => {
  const lines = input.trim().split('\n');
  const ops = lines.pop()!.split(/\s+/);
  const nums = lines.map((line) =>
    line
      .trim()
      .split(/\s+/)
      .map((x) => {
        return Number.parseInt(x);
      }),
  );

  return {
    operators: ops,
    // transpose this so we collect items based
    // on their column first.
    numbers: transpose(nums!),
  };
};
