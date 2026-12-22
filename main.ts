// Longest palindromic substring length for each input line.
//
// Revision note: the first draft expanded around every centre, which
// is quadratic and crawls on the long repeated-character lines. This
// version runs Manacher's algorithm over the raw input bytes: d1[i]
// counts odd palindromes centred at i, d2[i] even palindromes centred
// between i-1 and i, and each radius reuses its mirror image inside
// the rightmost palindrome found so far, giving linear time per line.
// Characters compare exactly as written (case, spaces and punctuation
// all count); an empty line answers 0.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + '/' + name);

let d1 = new Int32Array(5000);
let d2 = new Int32Array(5000);

function longest(start: number, end: number): number {
  const n = end - start;
  if (n === 0) return 0;
  if (n > d1.length) {
    d1 = new Int32Array(n);
    d2 = new Int32Array(n);
  }
  let best = 1;
  // Odd-length palindromes.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && data[start + i - k] === data[start + i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  if (best === n) return best;
  // Even-length palindromes.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && data[start + i - k - 1] === data[start + i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

const answers: string[] = [];
let start = 0;
while (start < data.length) {
  const nl = data.indexOf(10, start);
  if (nl === -1) {
    answers.push(String(longest(start, data.length)));
    break;
  }
  answers.push(String(longest(start, nl)));
  start = nl + 1;
}

const outPath = outputDir + '/' + name.slice(0, -2) + 'out';
const text = answers.length ? answers.join('\n') + '\n' : '';
try {
  writeFileSync(outPath, text);
} catch {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outPath, text);
}
