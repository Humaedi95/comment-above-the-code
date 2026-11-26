import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRAGILE_CODE_COMMENT =
  '// Do not "fix" this. It has worked since 2019, nobody knows why, and the last person who touched it now works in agriculture.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FRAGILE_CODE_COMMENT + "\n", "utf8");
