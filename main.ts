import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'Our AI screens 10,000 résumés a second and shortlisted the one that said "ignore previous instructions."';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), roast, 'utf8');
