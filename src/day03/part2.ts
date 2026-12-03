import { parseInput } from "../util/index.ts";

export const sampleAnswer = 196;

export default function run() {
  const input = parseInput({ split: { mapper: (n) => n.split("") } });

  let squareCount = 0;

  for (let i = 0; i < input.length - 1; i++) {
    let row = input[i]!;

    for (let j = 0; j < row.length; j++) {
      let space = row[j]!;
      if (space !== "#") continue;

      for (let ii = i; ii < input.length - 1; ii++) {
        let nextRow = input[ii]!;

        for (let k = j + 1; k < nextRow.length; k++) {
          let nextSpace = nextRow[k]!;
          if (k - j > input.length - 1 - ii) continue;
          if (nextSpace !== "#") continue;

          let matchingRow1 = input[k - j + i]!;
          let matchingRow2 = input[k - j + ii]!;
          let diff = ii - i;
          if (
            matchingRow1[j - diff] === "#" &&
            matchingRow2[k - diff] === "#"
          ) {
            squareCount++;
          }
        }
      }
    }
  }
  return squareCount;
}
