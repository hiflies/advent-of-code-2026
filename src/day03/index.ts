import {readInput} from "../utils/file";

export function day03Part1() {
    const squareCount = findSquareCount(1);
    console.log(squareCount);
}

export function day03Part2() {
    const squareCount = findSquareCount();
    console.log(squareCount);
}

function findSquareCount(maxRow?:number): number {
    const input = readInput(3).split('\n').map(line => line.split(''));
    let squareCount = 0;

    for (let y = 0; y < input.length; y++) {
        for (let x = 0; x < input[y].length; x++) {
            if (input[y][x] !== '#') {
                continue;
            }
            for (let j = y; j < (maxRow?y+maxRow:input.length); j++) {
                for (let i = x+1; i < input[j].length; i++) {
                    if (input[j][i] !== '#') {
                        continue;
                    }
                    const diffX = i - x;
                    const diffY = j - y;
                    if (input[y + diffX]?.[x - diffY] !== '#') {
                        continue;
                    }
                    if (input[j + diffX]?.[i - diffY] !== '#') {
                        continue;
                    }
                    squareCount++;
                }
            }
        }
    }
    return squareCount;
}
