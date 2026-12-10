import { writeFileSync, mkdirSync } from "node:fs";

const letter = "Dear future me, remember the night you sold at 2 a.m. because the red candles scared you, and by morning it had tripled? You didn't lose money that night. You lost trust in yourself. So write the plan before you buy, and let the plan decide — never the panic. Love, the you who learned it the expensive way.";

if (!letter.startsWith("Dear future me") || letter.length < 1 || letter.length > 500) {
  throw new Error("letter must address the future self and be 1-500 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
