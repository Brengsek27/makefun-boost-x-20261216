// Entry for make.fun's boost-x-daily-20261216-2000 bounty.
// Copies POSTS.json (the four public X post addresses) to the output
// directory and exits 0. Nothing this program writes is scored; the
// house reads POSTS.json from the repository and the posts from X.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
