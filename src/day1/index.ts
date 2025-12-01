import { parseInput } from './common';
import { starOne } from './starOne';
import { starTwo } from './starTwo';

// relative to root directory
const input = await Bun.file('./input/day1.txt').text();
const instructions = parseInput(input);

// star one
console.log('Star one:', starOne(instructions));
console.log('Star two:', starTwo(instructions));
