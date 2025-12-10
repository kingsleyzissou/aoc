import type { Matrix } from './types';

export const starOne = ({ operators, numbers }: Matrix) => {
  return operators.reduce((acc, operator, index) => {
    return (
      acc +
      numbers[index]!.reduce(
        (a, c) => {
          if (operator === '+') {
            return a + c;
          }

          return a * c;
        },
        // multiplying by zero will just turn
        // the series to 0. We need start the
        // accumulation with multiplying by 1
        operator === '+' ? 0 : 1,
      )
    );
  }, 0);
};
