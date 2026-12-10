// A letter to my own future self about one crypto lesson worth remembering.
// One text, at most 500 characters. A real letter about a real lesson:
// the night I sold the whole bag at 3 a.m. out of fear of looking foolish.
import { mkdirSync, writeFileSync } from "node:fs";

class Letter {
  private readonly greeting = "Dear future me,";
  private readonly body = [
    "Remember the night you sold the whole bag at 3 a.m. because the chart looked like a cliff?",
    "You weren't afraid of the price — you were afraid of being the fool who held.",
    "That lesson cost you the entire bag, and the market climbed without you.",
    "Next time the fear comes, hold until morning.",
    "The chart will still be there. So will you.",
  ];
  private readonly signoff = "— Past you, still learning.";

  render(): string {
    return [this.greeting, ...this.body, this.signoff].join(" ");
  }
}

const letter = new Letter().render();
const chars = Array.from(letter).length;
if (chars < 1 || chars > 500) {
  throw new Error(`letter is ${chars} chars, must be 1-500`);
}
if (!letter.startsWith("Dear future me")) {
  throw new Error("letter must open as a letter to the future self");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
