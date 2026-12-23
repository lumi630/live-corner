// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 lumi630
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r\n/g, '\n');
const lib = read('mediabunny.min.cjs');
if (createHash('sha256').update(lib).digest('hex') !== '444d8b97aae51b9c702b3eba5506ac45b2aee96bc41d9e76525e7fb957bcb65d') {
  throw Error('Expected the original Mediabunny 1.66.8 browser bundle.');
}
const page = read('page.html');
const marker = '/* MEDIABUNNY_BUNDLE */';
if (page.split(marker).length !== 2) throw Error('Missing or duplicate bundle marker');
const html = page.replace(marker, () => lib);
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) throw Error('Rebuild index.html with node build.cjs');
  console.log('index.html matches the sources.');
} else {
  fs.writeFileSync(path.join(__dirname, 'index.html'), html);
}
