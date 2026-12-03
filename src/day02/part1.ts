import { parseInput } from "../util/index.ts";

/** The example's answer. When set, `--sample` runs check against it. */
export const sampleAnswer = 16;

export default function run() {
  const program = parseInput({ split: { delimiter: "" } });
  const waypointSequence = "roygbv";
  let waypoints = "";

  for (let i = 0; i < program.length; i++) {
    waypoints += waypointSequence;
  }

  let count = 0;
  let steps = 0;
  let position = 0;
  while (program.length > 0 && count < 10000) {
    for (let i = position + 1; i < waypoints.length; i++) {
      if (program[0] === waypoints[i]) {
        steps += i - position;
        position = i;
        program.shift();
      }
    }

    count++;
  }

  return steps;
}
