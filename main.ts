// Note: bid just above the 3-points-per-unit cost, taking a share of the
// room up to the ceiling; scarcer capacity and later orders bid a little
// higher, seat 2 bids one lower to offset seat 1 priority on ties, and
// thin-margin or unaffordable orders are passed. Fully deterministic.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in")) || "";
const lines = readFileSync(join(inDir, name), "utf8").trim().split("\n");
const n = Number(lines[0]);
const answers: string[] = [];

for (let i = 1; i <= n; i++) {
  const parts = lines[i].trim().split(/\s+/).map(Number);
  const order = parts[0];
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const seat = parts[4];
  const cost = 3 * size;
  const room = ceiling - cost;
  if (size > capacity || room < 2) {
    answers.push("pass");
    continue;
  }
  let bid = cost + 1 + Math.floor((room - 1) / 3);
  if (capacity <= 8 && room >= 6) bid += 1;
  if (order >= 24 && room >= 9) bid += 1;
  if (seat === 2) bid -= 1;
  if (bid <= cost) bid = cost + 1;
  if (bid > ceiling) bid = ceiling;
  answers.push(String(bid));
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), answers.join("\n") + "\n");
