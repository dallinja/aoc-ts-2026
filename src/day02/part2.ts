import { parseInput } from "../util/index.ts";

/** The example's answer. When set, `--sample` runs check against it. */
export const sampleAnswer = 55;

export default function run() {
  const program = parseInput({ split: { delimiter: "" } });
  const waypointSequence = "roygbv";
  let waypoints = "";

  for (let i = 0; i < program.length; i++) {
    waypoints += waypointSequence;
  }

  let newProgram = getNewProgram(program);

  let count = 0;
  let steps = 0;
  let position = 0;
  while (newProgram.length > 0 && count < 10000) {
    for (let i = position + 1; i < waypoints.length; i++) {
      if (newProgram[0] === waypoints[i]) {
        steps += i - position;
        position = i;
        newProgram.shift();
      }
    }

    count++;
  }

  return steps;
}

function getNewProgram(program: string[]) {
  let counts: Record<string, number> = {};

  for (let waypoint of program) {
    counts[waypoint] = (counts[waypoint] ?? 0) + 1;
  }

  return [
    ...Array(counts["r"] ?? 0).fill("r"),
    ...Array(counts["v"] ?? 0).fill("v"),
    ...Array(counts["b"] ?? 0).fill("b"),
    ...Array(counts["g"] ?? 0).fill("g"),
    ...Array(counts["y"] ?? 0).fill("y"),
    ...Array(counts["o"] ?? 0).fill("o"),
  ];
}

// ALTERNATE SOLUTION

// export default function run() {
//   const program = ["r", ...parseInput({ split: { delimiter: "" } })];

//   let counts: Record<string, number> = {};

//   for (let waypoint of program) {
//     counts[waypoint] = (counts[waypoint] ?? 0) + 1;
//   }

//   let steps = 0;
//   for (let color in counts) {
//     steps += ((counts[color] ?? 1) - 1) * 6;
//   }

//   return steps + 19;
// }
