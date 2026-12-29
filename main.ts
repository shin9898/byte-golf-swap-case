import { readdirSync, readFileSync, writeFileSync } from 'fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
for (const name of readdirSync(input)) {
  const text = readFileSync(input + '/' + name, 'latin1');
  writeFileSync(output + '/' + name.replace('.in', '.out'), text.replace(/[a-z]/gi, (c) => c < 'a' ? c.toLowerCase() : c.toUpperCase()), 'latin1');
}
