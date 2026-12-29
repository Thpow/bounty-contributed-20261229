import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (botDir === '' || outputDir === '') {
  throw new Error('empty grader directory');
}

await mkdir(outputDir, { recursive: true });
await copyFile(join(botDir, 'BOUNTY.json'), join(outputDir, 'BOUNTY.json'));