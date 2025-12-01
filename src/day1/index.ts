import { parseInput } from './common';
import { starOne } from './starOne';

// relative to root directory
const input = await Bun.file('./input/day1.txt').text();
const instructions = parseInput(input);

// star one
console.log('Star one:', starOne(instructions));
