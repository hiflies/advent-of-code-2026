import fs from 'node:fs';
import {config} from "./config";

export function readFile(filename: string): string {
    return fs.readFileSync(filename).toString();
}

export function readInput(day: number): string {
    const folder = `day${day.toString().padStart(2, '0')}`;
    if (config.test) {
        return readFile(`${folder}/input.example.txt`);
    }
    return readFile(`${folder}/input.txt`);
}
