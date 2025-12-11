import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day7.txt').text();
const lines = parseInput(input);

console.log('Star one: ', starOne(lines));
console.log('Star two: ', starTwo(lines));
