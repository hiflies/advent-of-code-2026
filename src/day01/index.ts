import {readInput} from "../utils/file";

export function day01Part1() {
    const sortedCounts = prepare();
    console.log(
        sortedCounts[sortedCounts.length - 1][0]*
        sortedCounts[sortedCounts.length - 2][0]*
        sortedCounts[sortedCounts.length - 3][0]
    );
}

export function day01Part2() {
    const sortedCounts = prepare();
    console.log(
        sortedCounts[0][0]*
        sortedCounts[1][0]*
        sortedCounts[2][0]
    );
}

function prepare(){
    const input = readInput(1).split("\n").map(Number);
    const counts = new Map<number, number>();
    for (const item of input) {
        const count = counts.get(item) ?? 0;
        counts.set(item, count + 1);
    }
    return Array.from(counts.entries()).sort(
        ([, a], [, b]) => a - b
    );
}