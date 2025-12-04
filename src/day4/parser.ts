export const parseInput = (input: string) =>
  input
    .trim()
    .split('\n')
    .map((line) => {
      return line
        .trim()
        .split('')
        .map((item) => (item === '@' ? 1 : 0));
    });
