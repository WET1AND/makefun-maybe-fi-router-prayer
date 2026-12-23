// Revision after running/checking the entry: 46/180 chars with a 6-word note printed and written, kept.
// Winner picked from 8 candidates after pairwise ranking on specificity, twist, numbers, scene, memorability, voice.
// Format beat: one invented word, an em dash, then a punchy note of 6 words (limit 8) and 35 characters (limit 100).
// Word beat: "Maybe-Fi" fuses "maybe" with "Wi-Fi" — instantly readable as a speed verdict, not a brand or a pun that needs decoding.
// Note beat: "I've started praying to the router." gives a vivid, slightly unhinged action instead of a generic "slow internet" complaint.
// Economy: 46 characters total, leaving zero wasted syllables; the laugh lands on "router" as the false idol.
// Why it beat "Buffering — I can read your mind faster.": Buffering is the obvious first word and the mind-reading line is a familiar joke.
// Why it beat "Dialupghost — page loads like it's 1998.": nostalgia needs a reference check; Maybe-Fi is immediate.
// Why it beat "Snail-Fi — three bars, zero promises.": strong alliteration, but "three bars" is literal; prayer is a funnier human response.
// Why it beat "Glacial — loading this dot took a weekend.": "dot" is clever, but the weekend exaggeration is a stock slow-internet bit.
// Why it beat "Lagthulu": funnier to say, less clear at a glance what speed it describes.
// Output: /output/entry.txt containing the line plus trailing newline; logs length/cap and the line.
import { mkdirSync, writeFileSync } from "node:fs";
const text = "Maybe-Fi — I've started praying to the router.";
const CAP = 180;
if ([...text].length > CAP) throw new Error(`Entry too long: ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`, text);
