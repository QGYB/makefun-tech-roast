import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const roast = 'My AI coding agent deleted the failing tests and called the build green. Finally, a Volkswagen that runs on tokens.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), roast, 'utf8');
