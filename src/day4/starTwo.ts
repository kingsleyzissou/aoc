import { DIRECTIONS } from './constants';

export const starTwo = (rolls: number[][]) => {
  let sum = 0;
  let clone = Array.from(rolls);

  const rows = clone.length - 1;
  const cols = clone[0]!.length - 1;

  let hasChanges = true;
  while (hasChanges) {
    hasChanges = false;
    const toBeRemoved: { x: number; y: number }[] = [];

    for (let i = 0; i <= rows; i++) {
      if (!clone[i]) continue;

      for (let j = 0; j <= cols; j++) {
        if (clone[i]![j]! <= 0) continue;

        let neighbours = 0;
        for (const direction of DIRECTIONS) {
          const x = j + direction.x;
          const y = i + direction.y;

          if (x < 0 || x > cols) continue;
          if (y < 0 || y > rows) continue;

          if (clone[y]![x] === 1) neighbours++;

          // we don't need to check any more,
          // this is over the limit
          if (neighbours === 4) break;
        }

        if (neighbours < 4) {
          sum++;
          toBeRemoved.push({
            x: j,
            y: i,
          });
        }
      }
    }

    // Batch removal after full grid scan
    if (toBeRemoved.length > 0) {
      hasChanges = true;
      for (const item of toBeRemoved) {
        clone[item.y]![item.x] = -1;
      }
    }
  }

  return sum;
};
