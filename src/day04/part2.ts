import { parseInput } from "../util/index.ts";

export const sampleAnswer = 16;
const ANY = "?";

export default function run() {
  const input = [parseInput({ split: false }).replaceAll(/\s/g, "")];
  // console.log("input: ", input);

  let count = 0;

  for (let barcode of input) {
    let questionRejected = removeQuestions(barcode);
    let questionRejectedSet = new Set(questionRejected);
    if (questionRejectedSet.size === 0 || questionRejectedSet.size === 1) {
      count++;
      // console.log("count: ", 1, count);
      continue;
    }

    let uniqCount = getUniqueCount(barcode);

    for (let i = uniqCount; i < barcode.length + 1; i++) {
      let instructions = barcode.substring(0, i);
      let barcodeSections = barcode.split("").reduce<string[]>((acc, c, i) => {
        if (i % instructions.length === 0) {
          acc.push(c);
        } else {
          acc[acc.length - 1] += c;
        }
        return acc;
      }, []);
      // console.log("barcodeSections: ", barcodeSections);
      let allMatch = barcodeSections.every(
        (s) =>
          new RegExp(
            instructions
              .substring(0, s.length)
              .replaceAll("?", ".")
              .replaceAll(/([^\.])/g, "[$1\?]")
          ).test(s) &&
          barcodeSections.every(
            (s2) =>
              s2 === s ||
              new RegExp(
                s
                  .substring(0, s2.length)
                  .replaceAll("?", ".")
                  .replaceAll(/([^\.])/g, "[$1\?]")
              ).test(s2)
          )
      );
      // console.log("allMatch: ", allMatch, instructions);

      if (allMatch) {
        count += instructions.length;
        // console.log("count: ", instructions.length, count);
        break;
      }
    }
  }

  return count;
}

function removeQuestions(str: string) {
  return str.split("").filter((s) => s !== ANY);
}

function getUniqueCount(barcode: string) {
  return new Set(removeQuestions(barcode)).size;
}
