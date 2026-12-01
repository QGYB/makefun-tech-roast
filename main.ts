import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'The AI learned to code from Stack Overflow, then closed Stack Overflow as a duplicate.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), roast, 'utf8');
