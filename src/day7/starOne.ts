export const starOne = (input: string[]) => {
  let sum = 0;

  const clone = Array.from(input);
  const first = clone.shift();
  // initialise the map with the starting point of the beam
  const beams = new Map().set(first!.indexOf('S'), 1);

  for (let line of clone) {
    for (const key of beams.keys()) {
      if (line[key] === '.') continue;
      beams.set(key - 1, beams.get(key));
      beams.set(key + 1, beams.get(key));
      beams.delete(key);
      sum++;
    }
  }

  return sum;
};
