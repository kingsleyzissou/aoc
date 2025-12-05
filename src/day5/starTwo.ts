import type { Database } from './types';

export const starTwo = ({ ranges }: Database) => {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const merged = [sorted[0]];

  // filter out overlapping ranges since the
  // numbers we are dealing with are very large
  sorted.forEach((current, index) => {
    if (index === 0) return;

    const prev = merged[merged.length - 1];

    if (!prev) return;

    if (current.start <= prev.end + 1) {
      prev!.end = Math.max(current.end, prev!.end);
    } else {
      merged.push(current);
    }
  });

  return merged.reduce((acc, current) => {
    return acc + (current!.end - current!.start + 1);
  }, 0);
};
