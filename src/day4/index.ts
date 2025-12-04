import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day4.txt').text();
const rolls = parseInput(input);

console.log('Star one: ', starOne(rolls));
console.log('Star two: ', starTwo(rolls));
