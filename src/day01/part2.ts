import { parseInput } from "../util/index.ts";

/** The example's answer. When set, `--sample` runs check against it. */
export const sampleAnswer = 193050;

export default function run() {
  const input = parseInput({ split: { mapper: Number } });

  let counts: Record<string, number> = {};

  for (let id of input) {
    counts[id] = (counts[id] ?? 0) + 1;
  }

  let entries = Object.entries(counts).sort(
    (a: [string, number], b: [string, number]) => a[1] - b[1]
  );

  return (
    Number(entries[0]?.[0] || 0) *
    Number(entries[1]?.[0] || 0) *
    Number(entries[2]?.[0] || 0)
  );
}
