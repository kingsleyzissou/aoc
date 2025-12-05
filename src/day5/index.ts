import { parseInput } from './parser';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day5.txt').text();
const db = parseInput(input);

console.log('Star one: ', starOne(db));
console.log('Star two: ', starTwo(db));
