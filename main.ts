// Writes one warm sentence meant to make a stranger smile to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "May a stranger on your train catch your eye, smile first, and make the whole carriage feel like it's on your side.");
