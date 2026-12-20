#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const MARKER = '⟦'; // ⟦
const SRC_DIR = join(process.cwd(), 'src');

function walk(dir) {
  const results = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(tsx|ts|md)$/.test(name)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(SRC_DIR);
const found = [];

for (const file of files) {
  const content = readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  lines.forEach((line, i) => {
    if (line.includes(MARKER)) {
      found.push({ file, line: i + 1, text: line.trim() });
    }
  });
}

if (found.length === 0) {
  console.log('check:content — aucun point ouvert ⟦ ⟧ trouvé.');
  process.exit(0);
}

console.warn(`\ncheck:content — ${found.length} point(s) ouvert(s) trouvé(s) :\n`);
for (const { file, line, text } of found) {
  const rel = file.replace(process.cwd() + '/', '');
  console.warn(`  ${rel}:${line}  ${text}`);
}
console.warn('');

if (process.env.VERCEL_ENV === 'production') {
  console.error('Déploiement en production bloqué : des points ouverts ⟦ ⟧ sont présents.');
  process.exit(1);
} else {
  console.warn('Avertissement uniquement (pas en production). Poursuite du build.');
  process.exit(0);
}
