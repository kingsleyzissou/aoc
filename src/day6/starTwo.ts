import { accumulator, transpose } from './helpers';
import type { Matrix } from './types';

export const starTwo = ({ operators, numbers }: Matrix) => {
  return operators.reduce((acc, operator, index) => {
    const transform = numbers.map((num) => {
      const digits = num.map((n) => n.split('').reverse());
      // transpose/invert the matrix, so we can get the
      // numbers in the format we want.
      return transpose(digits)
        .map((s) => s.join('').trim())
        .filter((s) => s !== '');
    });

    return (
      acc +
      transform[index]!.reduce(
        accumulator(operator),
        // multiplying by zero will just turn
        // the series to 0. We need start the
        // accumulation with multiplying by 1
        operator === '+' ? 0 : 1,
      )
    );
  }, 0);
};
