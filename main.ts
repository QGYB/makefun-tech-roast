import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = "My AI cited three sources. Two don't exist. The third is me, asking the question.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), roast, 'utf8');
