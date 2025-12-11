export const starTwo = (input: string[]) => {
  let sum = 0;

  const clone = Array.from(input);
  const first = clone.shift();
  // initialise the map with the starting point of the beam
  const beams = new Map().set(first!.indexOf('S'), 1);

  for (let line of clone) {
    for (const [key, value] of beams.entries()) {
      if (line[key] === '.') continue;
      beams.set(key - 1, (beams.get(key - 1) ?? 0) + value);
      beams.set(key + 1, (beams.get(key + 1) ?? 0) + value);
      beams.delete(key);
    }
  }

  for (const value of beams.values()) {
    sum += value;
  }

  return sum;
};
