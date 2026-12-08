import {readInput} from "../utils/file";

export function day02Part1() {
    const input = readInput(2).split('');

    const result = runProgram(input);
    console.log(result);
}

export function day02Part2() {
    let input = readInput(2).split('');
    const order = 'rvbgyo';
    input = input.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const result = runProgram(input);
    console.log(result);
}

function runProgram(input: string[]): number {
    const sequence = 'roygbv';
    let result = 0;

    for (const item of input) {
        const current = result % sequence.length;
        const next = sequence.indexOf(item);
        let diff = next - current;
        if (diff <= 0) {
            diff += sequence.length;
        }
        result += diff;
    }
    return result;
}