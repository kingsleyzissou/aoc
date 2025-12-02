import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day2.txt').text();
const ranges = parseInput(input);

console.log('Star one: ', starOne(ranges));
console.log('Star two: ', starTwo(ranges));
