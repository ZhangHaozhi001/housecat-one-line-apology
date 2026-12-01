import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the cat blames the coffee for sitting in its sunbeam,
// then claims the now-warm keyboard as its own property.
const LINE =
  "Sorry I knocked your coffee onto the keyboard, but it was sitting in my sunbeam, the keys were cold, and now they are warm and mine.";

function main(): void {
  if (LINE.length === 0 || LINE.length > 200) {
    throw new Error("entry must be a single line of 1 to 200 characters");
  }
  mkdirSync("/output", { recursive: true });
  writeEntry(LINE);
}

function writeEntry(text: string): void {
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${Buffer.byteLength(text, "utf8")} bytes to /output/entry.txt`);
}

main();
