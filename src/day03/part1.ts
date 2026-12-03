import { parseInput } from "../util/index.ts";

export const sampleAnswer = 30;

export default function run() {
  const input = parseInput({ split: { mapper: (n) => n.split("") } });

  let squareCount = 0;

  for (let i = 0; i < input.length - 1; i++) {
    let row = input[i]!;

    for (let j = 0; j < row.length; j++) {
      let space = row[j]!;
      if (space !== "#") continue;

      for (let k = j + 1; k < row.length; k++) {
        let nextSpace = row[k]!;
        if (k - j > input.length - 1 - i) continue;
        if (nextSpace !== "#") continue;

        let matchingRow = input[k - j + i]!;
        if (matchingRow[j] === "#" && matchingRow[k] === "#") {
          squareCount++;
        }
      }
    }
  }
  return squareCount;
}
