import * as fs from "fs";

// Funny because it anthropomorphizes the plant and blames neglect on a breakup.
const complaint =
  "If I wanted to live in a dark room with no water I'd move back to your ex's apartment.";

const targets = ["/output/entry.txt", "./entry.txt"];
let ok = false;

for (const target of targets) {
  try {
    fs.writeFileSync(target, complaint, { encoding: "utf8" });
    console.log(`Tersimpan di ${target}`);
    ok = true;
    break;
  } catch {
    continue;
  }
}

if (!ok) {
  console.error("Gagal menulis ke semua target.");
  process.exit(1);
}
