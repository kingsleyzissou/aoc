const DIRECTIONS = [
  { x: -1, y: -1 },
  { x: 0, y: -1 },
  { x: 1, y: -1 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: -1, y: 1 },
  { x: 0, y: 1 },
  { x: 1, y: 1 },
] as const;

export const starOne = (rolls: number[][]) => {
  let sum = 0;

  const rows = rolls.length - 1;
  const cols = rolls[0]!.length - 1;
  for (let i = 0; i <= rows; i++) {
    if (!rolls[i]) continue;

    for (let j = 0; j <= cols; j++) {
      if (!rolls[i]![j]) continue;

      let neighbours = 0;
      for (const direction of DIRECTIONS) {
        const x = j + direction.x;
        const y = i + direction.y;

        if (x < 0 || x > cols) continue;
        if (y < 0 || y > rows) continue;

        if (rolls[y]![x]) neighbours++;

        // we don't need to check any more,
        // this is over the limit
        if (neighbours === 4) break;
      }

      if (neighbours < 4) sum++;
    }
  }

  return sum;
};
