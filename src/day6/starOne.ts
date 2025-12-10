import { accumulator } from './helpers';
import type { Matrix } from './types';

export const starOne = ({ operators, numbers }: Matrix) => {
  return operators.reduce((acc, operator, index) => {
    return (
      acc +
      numbers[index]!.reduce(
        accumulator(operator),
        // multiplying by zero will just turn
        // the series to 0. We need start the
        // accumulation with multiplying by 1
        operator === '+' ? 0 : 1,
      )
    );
  }, 0);
};
