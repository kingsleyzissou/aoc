import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day3.txt').text();
const banks = parseInput(input);

console.log('Star one: ', starOne(banks));
console.log('Star two: ', starTwo(banks));
