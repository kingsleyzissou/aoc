export const transpose = (matrix: string[][]): string[][] => {
  const cols = matrix[0]!.length;
  return Array.from({ length: cols }, (_, col) =>
    matrix.map((row) => {
      return row[col]!;
    }),
  );
};

export const accumulator = (operator: string) => {
  return (a: number, c: string) => {
    const x = Number.parseInt(c);
    if (operator === '+') {
      return a + x;
    }

    return a * x;
  };
};
