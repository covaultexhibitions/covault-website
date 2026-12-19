/* CoVault: make the existing Join the mailing list button open in a new tab.
   Run from the cloned repository: node update-mailing-list.cjs
   Only matching HTML links are changed. Nothing is committed or deployed. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const site = path.join(root, 'dist');
const form = 'https://docs.google.com/forms/d/e/1FAIpQLSca6NaBVnJE6tdVagK92DSVbPS839Ev8Oe1evvRaVNqtcaGAw/viewform?usp=dialog';
if (!fs.existsSync(path.join(root, 'firebase.json')) || !fs.existsSync(path.join(site, 'index.html'))) {
  console.error('Please run this inside the cloned CoVault website folder.');
  process.exit(1);
}
let changed = 0, matches = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!entry.isFile() || !file.endsWith('.html')) continue;
    const old = fs.readFileSync(file, 'utf8');
    const updated = old.replace(/<a\b[^>]*>\s*Join the mailing list\s*<\/a\s*>/gi, anchor => {
      const open = anchor.match(/^<a\b[^>]*>/i)[0];
      const href = open.match(/\bhref\s*=\s*(['"])(.*?)\1/i);
      if (!href || href[2] !== form) return anchor;
      matches++;
      let tag = open.replace(/\s+target\s*=\s*(['"]).*?\1/i, '');
      const rel = tag.match(/\brel\s*=\s*(['"])(.*?)\1/i);
      const rels = new Set((rel ? rel[2] : '').split(/\s+/).filter(Boolean));
      rels.add('noopener'); rels.add('noreferrer');
      tag = tag.replace(/\s+rel\s*=\s*(['"]).*?\1/i, '');
      tag = tag.slice(0, -1) + ' target="_blank" rel="' + [...rels].join(' ') + '">';
      return tag + anchor.slice(open.length);
    });
    if (updated !== old) {
      fs.writeFileSync(file, updated, 'utf8');
      changed++;
      console.log('Updated: ' + path.relative(root, file));
    }
  }
}
walk(site);
console.log('Matching buttons: ' + matches + '; HTML files updated: ' + changed);
if (!matches) { console.error('No matching buttons found. No files changed.'); process.exitCode = 1; }
