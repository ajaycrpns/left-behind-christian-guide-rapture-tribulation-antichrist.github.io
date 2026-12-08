/*
 * app-source.mjs
 *
 * The application source used to be a single index.html with the data
 * packs inline. The packs now live in scripts/*.js (loaded with defer),
 * so the audit tools read index.html AND every script under scripts/,
 * concatenated in load order, and run their existing regexes over that.
 *
 * Rows and chapter-count declarations are byte-identical to what was
 * inline, so every check behaves exactly as before.
 *
 * No dependencies and no network.
 */

import fs from 'node:fs';
import path from 'node:path';

/** Concatenated source of index.html plus scripts/*.js, in load order. */
export function readAppSource(root) {
  const parts = [];

  const index = path.join(root, 'index.html');
  if (fs.existsSync(index)) {
    parts.push(fs.readFileSync(index, 'utf8'));
  }

  const scriptsDir = path.join(root, 'scripts');
  if (fs.existsSync(scriptsDir)) {
    const names = fs
      .readdirSync(scriptsDir)
      .filter(name => name.endsWith('.js'))
      .sort();
    for (const name of names) {
      parts.push(fs.readFileSync(path.join(scriptsDir, name), 'utf8'));
    }
  }

  return parts.join('\n');
}
