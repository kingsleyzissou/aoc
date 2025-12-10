import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day6.txt').text();
const matrix = parseInput(input);

console.log('Star one: ', starOne(matrix));
console.log('Star two: ', starTwo(matrix));
